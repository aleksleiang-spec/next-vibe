/**
 * Cortex Read Widget (CLI/MCP)
 * File content display with metadata header.
 * CLI: colored header + content
 * MCP: compact metadata + raw content
 */

import chalk from "chalk";
import { Box, Text } from "ink";
import { Platform } from "next-vibe/platforms/platforms";
import { useWidgetPlatform } from "next-vibe/unified-ui/_shared/use-widget-context";
import type { JSX } from "react";
import { useMemo } from "react";

import type { CortexReadResponseOutput } from "./definition";

interface CliWidgetProps {
  field: { value: CortexReadResponseOutput | null | undefined };
  fieldName: string;
}

export function CortexReadWidget({ field }: CliWidgetProps): JSX.Element {
  const platform = useWidgetPlatform();
  const isMcp = platform === Platform.MCP;

  const output = useMemo(() => {
    const v = field.value;
    if (!v) {
      return "";
    }

    if (isMcp) {
      const meta = [
        v.responsePath,
        `${v.size}B`,
        v.readonly ? "readonly" : "writable",
        v.truncated ? "truncated" : "",
      ]
        .filter(Boolean)
        .join(" | ");
      const link = v.downloadUrl ? `\ndownload: ${v.downloadUrl}` : "";
      return `${meta}${link}\n\n${v.content}`;
    }

    // CLI
    const flags: string[] = [];
    if (v.readonly) {
      flags.push(chalk.yellow("readonly"));
    }
    if (v.truncated) {
      flags.push(chalk.red("truncated"));
    }
    const flagStr = flags.length > 0 ? ` ${flags.join(" ")}` : "";

    const header = `${chalk.bold(v.responsePath)} ${chalk.dim(`${v.size}B`)}${flagStr}`;
    const link = v.downloadUrl ? `\n${chalk.dim(v.downloadUrl)}` : "";
    return `${header}${link}\n${"─".repeat(40)}\n${v.content}`;
  }, [field.value, isMcp]);

  if (!output) {
    return <Box />;
  }

  return (
    <Box flexDirection="column">
      <Text wrap="wrap">{output}</Text>
    </Box>
  );
}

CortexReadWidget.cliWidget = true as const;
