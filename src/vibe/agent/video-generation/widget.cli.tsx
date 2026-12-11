/**
 * Video Generation CLI Widget
 * Renders video generation result for CLI and MCP platforms.
 */

import chalk from "chalk";
import { Box, Text } from "ink";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { Platform } from "next-vibe/platforms/platforms";
import {
  useWidgetLocale,
  useWidgetPlatform,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import type { JSX } from "react";
import { useMemo } from "react";

import { resolveMediaSrc } from "../chat/storage/media-src";
import type { VideoGenerationPostResponseOutput } from "./definition";
import { scopedTranslation } from "./i18n";

interface CliWidgetProps {
  field: {
    value: VideoGenerationPostResponseOutput | null | undefined;
  };
  fieldName: string;
}

function renderCli(
  value: VideoGenerationPostResponseOutput,
  locale: CountryLanguage,
): string {
  const lines: string[] = [];
  lines.push(`${chalk.green("✓")} ${chalk.bold("Video generated")}`);
  lines.push("");
  lines.push(
    `${chalk.dim("URL")}       ${chalk.cyan(resolveMediaSrc(value.videoUrl, { absolute: true }))}`,
  );
  lines.push(
    `${chalk.dim("Credits")}   ${chalk.yellow(String(value.creditCost))}`,
  );
  if (value.outputResolution) {
    const { t } = scopedTranslation.scopedT(locale);
    lines.push(
      `${chalk.dim(t("post.resolution.label"))}   ${chalk.yellow(value.outputResolution)}`,
    );
  }
  if (value.jobId) {
    lines.push(`${chalk.dim("Job ID")}    ${chalk.yellow(value.jobId)}`);
  }
  return lines.join("\n");
}

function renderMcp(
  value: VideoGenerationPostResponseOutput,
  locale: CountryLanguage,
): string {
  const parts = [
    "Video generated successfully.",
    `URL: ${resolveMediaSrc(value.videoUrl, { absolute: true })}`,
    `Credits used: ${String(value.creditCost)}`,
  ];
  if (value.outputResolution) {
    const { t } = scopedTranslation.scopedT(locale);
    parts.push(`${t("post.resolution.label")} ${value.outputResolution}`);
  }
  if (value.jobId) {
    parts.push(`Job ID: ${value.jobId}`);
  }
  return parts.join("\n");
}

export function VideoGenerationWidget({ field }: CliWidgetProps): JSX.Element {
  const platform = useWidgetPlatform();
  const locale = useWidgetLocale();
  const isMcp = platform === Platform.MCP;

  const output = useMemo(() => {
    const value = field.value;
    if (!value) {
      return "";
    }
    return isMcp ? renderMcp(value, locale) : renderCli(value, locale);
  }, [field.value, isMcp, locale]);

  if (!output) {
    return <Box />;
  }

  return (
    <Box flexDirection="column">
      <Text wrap="truncate-end">{output}</Text>
    </Box>
  );
}

VideoGenerationWidget.cliWidget = true as const;

// The definition lazy-loads "./widget" by this name; on CLI/MCP that resolves
// to this file, so without the alias the renderer got undefined and crashed.
export { VideoGenerationWidget as VideoGenerationContainer };
