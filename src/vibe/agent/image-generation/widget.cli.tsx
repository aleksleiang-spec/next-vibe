/**
 * Image Generation CLI Widget
 * Renders image generation result for CLI and MCP platforms.
 */

import chalk from "chalk";
import { Box, Text } from "ink";
import { Platform } from "next-vibe/platforms/platforms";
import { useWidgetPlatform } from "next-vibe/unified-ui/_shared/use-widget-context";
import type { JSX } from "react";
import { useMemo } from "react";

import { resolveMediaSrc } from "../chat/storage/media-src";
import type { ImageGenerationPostResponseOutput } from "./definition";

interface CliWidgetProps {
  field: {
    value: ImageGenerationPostResponseOutput | null | undefined;
  };
  fieldName: string;
}

/** "2048x1152 (16:9)" when the delivered size is known. */
function sizeLabel(value: ImageGenerationPostResponseOutput): string | null {
  if (value.width === undefined || value.height === undefined) {
    return null;
  }
  const ratio = value.outputAspectRatio ? ` (${value.outputAspectRatio})` : "";
  return `${String(value.width)}x${String(value.height)}${ratio}`;
}

function renderCli(value: ImageGenerationPostResponseOutput): string {
  const lines: string[] = [];
  lines.push(`${chalk.green("✓")} ${chalk.bold("Image generated")}`);
  lines.push("");
  lines.push(
    `${chalk.dim("URL")}      ${chalk.cyan(resolveMediaSrc(value.imageUrl, { absolute: true }))}`,
  );
  const size = sizeLabel(value);
  if (size) {
    lines.push(`${chalk.dim("Size")}     ${size}`);
  }
  lines.push(
    `${chalk.dim("Credits")}  ${chalk.yellow(String(value.creditCost))}`,
  );
  return lines.join("\n");
}

function renderMcp(value: ImageGenerationPostResponseOutput): string {
  const size = sizeLabel(value);
  return [
    "Image generated successfully.",
    `URL: ${resolveMediaSrc(value.imageUrl, { absolute: true })}`,
    ...(size ? [`Size: ${size}`] : []),
    `Credits used: ${String(value.creditCost)}`,
  ].join("\n");
}

export function ImageGenerationWidget({ field }: CliWidgetProps): JSX.Element {
  const platform = useWidgetPlatform();
  const isMcp = platform === Platform.MCP;

  const output = useMemo(() => {
    const value = field.value;
    if (!value) {
      return "";
    }
    return (
      value.refusal?.message ?? (isMcp ? renderMcp(value) : renderCli(value))
    );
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

ImageGenerationWidget.cliWidget = true as const;

// The definition lazy-loads "./widget" by this name; on CLI/MCP that resolves
// to this file, so without the alias the renderer got undefined and crashed.
export { ImageGenerationWidget as ImageGenerationContainer };
