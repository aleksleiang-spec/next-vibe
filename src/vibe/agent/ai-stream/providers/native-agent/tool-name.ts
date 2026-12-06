/**
 * Native built-in tool row names (`native:<cli>:<tool>`). Pure, so the chat
 * widget can recognise native rows without pulling in the provider.
 */

/** Tool name prefix of native built-in tool rows. */
export const NATIVE_TOOL_PREFIX = "native:";

export type NativeCli = "claude";

export function nativeToolName(cli: NativeCli, tool: string): string {
  return `${NATIVE_TOOL_PREFIX}${cli}:${tool}`;
}

export function isNativeToolName(toolName: string): boolean {
  return toolName.startsWith(NATIVE_TOOL_PREFIX);
}
