/**
 * Sound Effect CLI Widget
 * Renders the generated sound effect for CLI and MCP platforms.
 */

import chalk from "chalk";
import { Box, Text } from "ink";
import { Platform } from "next-vibe/platforms/platforms";
import { useWidgetPlatform } from "next-vibe/unified-ui/_shared/use-widget-context";
import type { JSX } from "react";
import { useMemo } from "react";

import { resolveMediaSrc } from "../chat/storage/media-src";
import type { SoundEffectPostResponseOutput } from "./definition";

interface CliWidgetProps {
  field: {
    value: SoundEffectPostResponseOutput | null | undefined;
  };
  fieldName: string;
}

function renderCli(value: SoundEffectPostResponseOutput): string {
  return [
    `${chalk.green("✓")} ${chalk.bold("Sound effect generated")}`,
    "",
    `${chalk.dim("URL")}       ${chalk.cyan(resolveMediaSrc(value.audioUrl, { absolute: true }))}`,
    `${chalk.dim("Length")}    ${chalk.yellow(`${String(value.generatedSeconds)}s`)}`,
    `${chalk.dim("Credits")}   ${chalk.yellow(String(value.creditCost))}`,
  ].join("\n");
}

function renderMcp(value: SoundEffectPostResponseOutput): string {
  return [
    "Sound effect generated.",
    `URL: ${resolveMediaSrc(value.audioUrl, { absolute: true })}`,
    `Length: ${String(value.generatedSeconds)}s`,
    `Credits used: ${String(value.creditCost)}`,
  ].join("\n");
}

export function SoundEffectWidget({ field }: CliWidgetProps): JSX.Element {
  const platform = useWidgetPlatform();
  const isMcp = platform === Platform.MCP;
  const output = useMemo(() => {
    const value = field.value;
    if (!value) {
      return "";
    }
    return isMcp ? renderMcp(value) : renderCli(value);
  }, [field.value, isMcp]);
  if (!output) {
    return <Box />;
  }
  return (
    <Box flexDirection="column">
      <Text wrap="truncate-end">{output}</Text>
    </Box>
  );
}

SoundEffectWidget.cliWidget = true as const;

// The definition lazy-loads "./widget" by this name; on CLI/MCP that resolves
// to this file.
export { SoundEffectWidget as SoundEffectContainer };
