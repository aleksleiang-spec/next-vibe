#!/usr/bin/env node

import { readFileSync } from "node:fs";
import { createInterface } from "node:readline/promises";

import { Command, Option } from "commander";
import { z } from "zod";

import { pathToAliasMap } from "@/generated/endpoints/alias-map-dev";

import { FieldDataType } from "../../core/definition/enums";
import type { ResponseType } from "../../core/route/response.schema";
import { parseError } from "../../core/utils/parse-error";
import { TOOL_HELP_ALIAS } from "../../help-tool/constants";
import { createLogger } from "../../logger/create-logger";
import { enableMcpSilentMode } from "../../logger/debug";
import { createCliBypassUser } from "../../platforms/cli/auth/cli-bypass-user";
import { Platform } from "../../platforms/platforms";
import configDefinition from "./config/definition";
import { VIBE_CHECK_ALIAS } from "./constants";
import checkDefinition from "./definition";

declare const VIBE_PACKAGE_NAME: string;

interface CommandOptions {
  data?: string;
  output: "pretty" | "json";
  verbose?: boolean;
}

function dataOptions(command: Command): Command {
  return command
    .option("-d, --data <json>", "Supply endpoint parameters as JSON")
    .addOption(
      new Option("-o, --output <format>", "Output format")
        .choices(["pretty", "json"])
        .default("pretty"),
    )
    .option("-v, --verbose", "Show debug logs");
}

function kebabCase(name: string): string {
  return name.replaceAll(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
}

const configFields = Object.entries(
  configDefinition.POST.fields.children,
).filter(
  ([, field]) =>
    "fieldType" in field && field.fieldType === FieldDataType.BOOLEAN,
);
const booleanOptions = new Set([
  "extensive",
  "strict",
  "full",
  "summary-only",
  ...configFields.map(([name]) => kebabCase(name)),
]);

function addBooleanOption(command: Command, name: string, label: string): void {
  command.option(`--${name}`, label);
  command.addOption(new Option(`--no-${name}`).hideHelp());
}

function normalizeArguments(args: readonly string[]): string[] {
  const aliases = new Map(Object.entries(pathToAliasMap));
  const optionsEnd = args.indexOf("--");
  return args.map((arg, index) => {
    if (index === 0) {
      const alias = aliases.get(arg);
      if (alias === TOOL_HELP_ALIAS) {
        return "help";
      }
      if (alias) {
        return alias;
      }
    }
    if (optionsEnd !== -1 && index >= optionsEnd) {
      return arg;
    }

    // Accept the camelCase and --flag=false forms from the full CLI.
    const match = /^--(no-)?([\w-]+)(?:=(true|false))?$/.exec(arg);
    if (!match?.[2]) {
      return arg;
    }
    const name = kebabCase(match[2]);
    return booleanOptions.has(name)
      ? `--${match[1] || match[3] === "false" ? "no-" : ""}${name}`
      : arg;
  });
}

function printResult<T>(
  result: ResponseType<T>,
  output: CommandOptions["output"],
  format: (data: T) => string,
): void {
  if (output === "json") {
    process.stdout.write(`${JSON.stringify(result)}\n`);
  } else if (result.success) {
    process.stdout.write(`${format(result.data)}\n`);
  } else {
    process.stderr.write(`${result.message}\n`);
  }
  if (!result.success || result.isErrorResponse) {
    process.exitCode = 1;
  }
}

async function promptConfig(
  options: Record<string, boolean | string | undefined>,
): Promise<void> {
  const wizard = createInterface({
    input: process.stdin,
    output: process.stderr,
  });
  try {
    for (const [name, field] of configFields) {
      if (name === "interactive" || options[name] !== undefined) {
        continue;
      }
      const configured = field.schema.safeParse(undefined);
      const hint =
        configured.success && configured.data === true
          ? "Y/n"
          : "y/n, Enter for default";
      const answer = await wizard.question(`${field.label ?? name} [${hint}] `);
      const choice = answer.trim();
      if (/^(y(es)?|no?)$/i.test(choice)) {
        options[name] = /^y/i.test(choice);
      }
    }
  } finally {
    wizard.close();
  }
}

async function main(): Promise<void> {
  const { version } = z
    .object({ version: z.string() })
    .parse(
      JSON.parse(
        readFileSync(new URL("../package.json", import.meta.url), "utf8"),
      ),
    );
  const program = new Command()
    .name(VIBE_PACKAGE_NAME)
    .description("Run code quality checks in the current project")
    .version(version);

  const check = dataOptions(
    program.command(`${VIBE_CHECK_ALIAS} [paths...]`, { isDefault: true }),
  )
    .description("Check files or directories (default command)")
    .option("--timeout <seconds>", "Maximum time per check")
    .option("--limit <count>", "Maximum issues per page")
    .option("--page <number>", "Results page")
    .option("--filter <value...>", "Filter by path, message, or rule");

  addBooleanOption(check, "extensive", "Include test and generated files");
  addBooleanOption(check, "strict", "Apply strict rules to every path");
  addBooleanOption(
    check,
    "full",
    "Allow a repo-wide check from a coding agent (deploy gate only)",
  );
  addBooleanOption(check, "summary-only", "Print issue counts only");

  check.action(async (paths: string[], options: CommandOptions) => {
    const { data: rawData, output, verbose, ...flags } = options;
    const request = checkDefinition.POST.requestSchema.safeParse(
      rawData === undefined
        ? { ...flags, paths: paths.length > 0 ? paths : undefined }
        : JSON.parse(rawData),
    );
    if (!request.success) {
      return check.error(request.error.message);
    }
    if (output === "json") {
      enableMcpSilentMode();
    }
    const { VibeCheckRepository } = await import("./repository/repository");
    const controller = new AbortController();
    const cancel = (): void => controller.abort();
    process.once("SIGINT", cancel);
    try {
      const result = await VibeCheckRepository.execute(
        request.data,
        createLogger(verbose, "en-US"),
        Platform.CLI_PACKAGE,
        createCliBypassUser(),
        controller.signal,
      );
      if (controller.signal.aborted) {
        process.exitCode = 130;
        return;
      }
      printResult(result, output, (data) => {
        const lines = (data.items ?? []).map((issue) => {
          const location = [issue.file, issue.line, issue.column]
            .filter((part) => part !== undefined)
            .join(":");
          const rule = issue.rule ? ` (${issue.rule})` : "";
          return `${location} ${issue.severity} ${issue.message}${rule}`;
        });
        const issueCount = `${data.totalIssues} ${data.totalIssues === 1 ? "issue" : "issues"}`;
        const fileCount = `${data.totalFiles} ${data.totalFiles === 1 ? "file" : "files"}`;
        lines.push(`${issueCount} in ${fileCount}`);
        return lines.join("\n");
      });
    } finally {
      process.off("SIGINT", cancel);
    }
  });

  const config = dataOptions(program.command("config")).description(
    "Create check.config.ts",
  );
  for (const [name, field] of configFields) {
    addBooleanOption(config, kebabCase(name), field.label ?? name);
  }
  config.action(
    async (
      options: CommandOptions & Record<string, boolean | string | undefined>,
    ) => {
      const { data: rawData, output, verbose, ...flags } = options;
      if (
        rawData === undefined &&
        flags.interactive !== false &&
        process.stdin.isTTY &&
        output === "pretty"
      ) {
        await promptConfig(flags);
      }
      const request = configDefinition.POST.requestSchema.safeParse(
        rawData === undefined ? flags : JSON.parse(rawData),
      );
      if (!request.success) {
        return config.error(request.error.message);
      }
      if (output === "json") {
        enableMcpSilentMode();
      }
      const { ConfigCreateRepository } = await import("./config/repository");
      const result = await ConfigCreateRepository.execute(
        request.data,
        createLogger(verbose, "en-US"),
        Platform.CLI_PACKAGE,
        true,
      );
      printResult(result, output, (data) => data.message);
    },
  );

  program
    .command("mcp")
    .description("Start the checker MCP server over stdio")
    .action(async () => {
      if (process.env.PROJECT_ROOT) {
        process.chdir(process.env.PROJECT_ROOT);
      }
      enableMcpSilentMode();
      const { startCheckerMcp } = await import("./package-mcp");
      await startCheckerMcp(VIBE_PACKAGE_NAME, version);
    });

  await program.parseAsync(normalizeArguments(process.argv.slice(2)), {
    from: "user",
  });
}

void main().catch((error: Error) => {
  process.stderr.write(`${parseError(error).message}\n`);
  process.exitCode = 1;
});
