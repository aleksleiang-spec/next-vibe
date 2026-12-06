import { describe, expect, test } from "bun:test";
import { createEndpointLogger } from "next-vibe/logger/server";
import { utils, version, write } from "xlsx";

import { extractDocumentText } from "./attachments";

const logger = createEndpointLogger(false, "en-US");
const XLSX_MIME =
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

function versionParts(value: string): number[] {
  return value.split(".").map((part) => Number.parseInt(part, 10));
}

describe("chat attachment XLSX extraction", () => {
  // Chat attachments are untrusted. SheetJS before 0.19.3 lets a crafted
  // workbook pollute Object.prototype (CVE-2023-30533) and before 0.20.2
  // has a ReDoS; both run in the shared server process on parse.
  test("the bundled SheetJS parser is 0.20.2 or newer", () => {
    const [major = 0, minor = 0, patch = 0] = versionParts(version);
    const atLeast =
      major > 0 || minor > 20 || (minor === 20 && patch >= 2);
    expect(atLeast).toBe(true);
  });

  test("extracts every sheet as CSV text", async () => {
    const workbook = utils.book_new();
    utils.book_append_sheet(
      workbook,
      utils.aoa_to_sheet([
        ["name", "amount"],
        ["coffee", 3],
      ]),
      "Costs",
    );
    const buffer = Buffer.from(
      write(workbook, { type: "buffer", bookType: "xlsx" }),
    );

    const text = await extractDocumentText(buffer, XLSX_MIME, logger);

    expect(text).toBe("[Sheet: Costs]\nname,amount\ncoffee,3");
    expect(Object.hasOwn(Object.prototype, "Costs")).toBe(false);
  });
});
