"use client";

import { Button } from "next-vibe/ui/components/button";
import {
  downloadBinaryFile,
  supportsTextFileDownload,
} from "next-vibe/ui/lib/download";
import type { JSX } from "react";

export function FilingDownloadButton({
  original,
  label,
}: {
  original: { filename: string; mimeType: string; contents: string };
  label: string;
}): JSX.Element | null {
  if (!supportsTextFileDownload) {
    return null;
  }
  return (
    <Button
      type="button"
      className="self-start"
      onClick={() => {
        const bytes = Uint8Array.from(atob(original.contents), (character) =>
          character.charCodeAt(0),
        );
        downloadBinaryFile(original.filename, bytes, original.mimeType);
      }}
    >
      {label}
    </Button>
  );
}
