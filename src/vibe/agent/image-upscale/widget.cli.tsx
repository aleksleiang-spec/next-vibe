/**
 * Image Upscale CLI Widget
 * Renders the upscaled image for CLI and MCP platforms.
 */

import chalk from "chalk";
import { Box, Text } from "ink";
import { Platform } from "next-vibe/platforms/platforms";
import { useWidgetPlatform } from "next-vibe/unified-ui/_shared/use-widget-context";
import type { JSX } from "react";
import { useMemo } from "react";

import { resolveMediaSrc } from "../chat/storage/media-src";
import type { ImageUpscalePostResponseOutput } from "./definition";

interface CliWidgetProps {
  field: {
    value: ImageUpscalePostResponseOutput | null | undefined;
  };
  fieldName: string;
}

function renderCli(value: ImageUpscalePostResponseOutput): string {
  return [
    `${chalk.green("✓")} ${chalk.bold("Image upscaled")}`,
    "",
    `${chalk.dim("URL")}       ${chalk.cyan(resolveMediaSrc(value.imageUrl, { absolute: true }))}`,
    `${chalk.dim("Size")}      ${chalk.yellow(`${String(value.width ?? "?")} x ${String(value.height ?? "?")}`)}`,
    `${chalk.dim("Credits")}   ${chalk.yellow(String(value.creditCost))}`,
  ].join("\n");
}

function renderMcp(value: ImageUpscalePostResponseOutput): string {
  return [
    "Image upscaled.",
    `URL: ${resolveMediaSrc(value.imageUrl, { absolute: true })}`,
    `Size: ${String(value.width ?? "?")} x ${String(value.height ?? "?")} px`,
    `Credits used: ${String(value.creditCost)}`,
  ].join("\n");
}

export function ImageUpscaleWidget({ field }: CliWidgetProps): JSX.Element {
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

ImageUpscaleWidget.cliWidget = true as const;

// The definition lazy-loads "./widget" by this name; on CLI/MCP that resolves
// to this file.
export { ImageUpscaleWidget as ImageUpscaleContainer };
