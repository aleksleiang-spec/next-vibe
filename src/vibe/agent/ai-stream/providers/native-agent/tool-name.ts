/**
 * Native built-in tool row names (`native:<cli>:<tool>`). Pure, so the chat
 * widget can recognise native rows without pulling in the provider.
 */

/** Tool name prefix of native built-in tool rows. */
export const NATIVE_TOOL_PREFIX = "native:";

export const NATIVE_CLIS = ["claude", "codex", "agy"] as const;
export type NativeCli = (typeof NATIVE_CLIS)[number];

export type NativeTool = { cli: NativeCli; tool: string };

export function nativeToolName(cli: NativeCli, tool: string): string {
  return `${NATIVE_TOOL_PREFIX}${cli}:${tool}`;
}

export function isNativeToolName(toolName: string): boolean {
  return toolName.startsWith(NATIVE_TOOL_PREFIX);
}

/** Recover the CLI and tool name from a row written before native metadata. */
export function parseNativeToolName(toolName: string): NativeTool | undefined {
  if (!isNativeToolName(toolName)) {
    return undefined;
  }
  const cli = NATIVE_CLIS.find((candidate) =>
    toolName.startsWith(`${NATIVE_TOOL_PREFIX}${candidate}:`),
  );
  if (!cli) {
    return undefined;
  }
  const tool = toolName.slice(NATIVE_TOOL_PREFIX.length + cli.length + 1);
  return tool.trim() ? { cli, tool } : undefined;
}
