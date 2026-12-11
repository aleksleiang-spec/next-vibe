import "server-only";

import { spawn } from "node:child_process";
import { createHash } from "node:crypto";

import { MAX_FILING_BASE64_LENGTH, MAX_FILING_FILE_BYTES } from "./limits";

export interface FilingOriginal {
  contents: string;
  filename: string;
  mimeType: "application/xml" | "application/pdf";
  sha256: string;
}

export function readFilingOriginal(
  contents: string,
  name: string,
): FilingOriginal | null {
  if (!contents || contents.length > MAX_FILING_BASE64_LENGTH) {
    return null;
  }
  const bytes = Buffer.from(contents, "base64");
  if (
    bytes.length > MAX_FILING_FILE_BYTES ||
    bytes.toString("base64") !== contents
  ) {
    return null;
  }
  const pdf =
    /^%PDF-[12]\.\d/u.test(bytes.subarray(0, 8).toString("ascii")) &&
    bytes.subarray(-1024).toString("ascii").trimEnd().endsWith("%%EOF");
  const xml = bytes.toString("utf8");
  if (
    !pdf &&
    (!Buffer.from(xml, "utf8").equals(bytes) ||
      !/^\s*<(?:\?xml\s|[a-z_])/iu.test(xml) ||
      /<!\s*(?:DOCTYPE|ENTITY)\b|\0/iu.test(xml))
  ) {
    return null;
  }
  return {
    contents,
    filename: `${name}.${pdf ? "pdf" : "xml"}`,
    mimeType: pdf ? "application/pdf" : "application/xml",
    sha256: createHash("sha256").update(bytes).digest("hex"),
  };
}

// Run only after the registered local XSD has validated the document. Check the
// exact filing identity in the immutable XML, including the official R/O/D code.
export async function readControlStatementIdentity(
  xml: string,
): Promise<string | null> {
  const identity = "/*/*[local-name()='Identifikacia']";
  const period = `${identity}/*[local-name()='Obdobie']`;
  const fields = [
    `${identity}/*[local-name()='IcDphPlatitela']`,
    `${identity}/*[local-name()='Druh']`,
    `${period}/*[local-name()='Rok']`,
    `${period}/*[local-name()='Mesiac']`,
    `${period}/*[local-name()='Stvrtrok']`,
  ];
  return parseXml(xml, `concat(${fields.join(", '|', ")})`);
}

export async function readFilingXmlRoot(
  original: FilingOriginal,
): Promise<string | null> {
  return parseXml(
    Buffer.from(original.contents, "base64").toString("utf8"),
    "local-name(/*)",
  );
}

async function parseXml(
  xml: string,
  expression: string,
): Promise<string | null> {
  const args = ["--nonet", "--nocatalogs", "--xpath", expression, "-"];
  try {
    if (typeof Bun !== "undefined") {
      const process = Bun.spawn(["xmllint", ...args], {
        stdin: new Blob([xml]),
        stdout: "pipe",
        stderr: "ignore",
      });
      const [code, output] = await Promise.all([
        process.exited,
        new Response(process.stdout).text(),
      ]);
      return code === 0 ? output.trim() : null;
    }
    return await new Promise((resolve) => {
      const child = spawn("xmllint", args, {
        stdio: ["pipe", "pipe", "ignore"],
      });
      let output = "";
      child.stdout.setEncoding("utf8").on("data", (value: string) => {
        output += value;
      });
      child.stdin.on("error", () => resolve(null));
      child.on("error", () => resolve(null));
      child.on("close", (code) => resolve(code === 0 ? output.trim() : null));
      child.stdin.end(xml, "utf8");
    });
  } catch {
    return null;
  }
}
