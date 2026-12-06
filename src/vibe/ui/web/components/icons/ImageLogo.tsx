"use client";

import type { JSX } from "react";
import { useEffect, useState } from "react";

import { cn } from "../../../../unified-ui/_shared/cn";
import { addDocumentListener, getVisibilityState } from "../../lib/dom";

/**
 * Provider logo image with a letter badge when the image cannot load.
 * Network content filters answer some provider logo URLs with their own
 * block page (prod 2026-11-29: /images/providers/uncensored.ai.png -> HTTP
 * 418 HTML from outside our edge); the model row keeps a clean mark instead
 * of a broken-image icon. If a mobile browser aborts an in-flight download
 * while the tab is hidden (prod q-kQTvQms1zSwVHO), retry once when the tab
 * returns visible so the real logo recovers instead of staying stuck on the
 * fallback letter. The failed load itself is still reported by the global
 * resource error listener.
 */
export function ImageLogo({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}): JSX.Element {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const [hiddenRetryPendingSrc, setHiddenRetryPendingSrc] = useState<
    string | null
  >(null);
  const [hiddenRetriedSrc, setHiddenRetriedSrc] = useState<string | null>(null);
  const [retryNonce, setRetryNonce] = useState(0);

  useEffect(() => {
    if (hiddenRetryPendingSrc !== src) {
      return;
    }
    const retryIfVisible = (): void => {
      if (getVisibilityState() !== "visible") {
        return;
      }
      setHiddenRetryPendingSrc(null);
      setHiddenRetriedSrc(src);
      setFailedSrc(null);
      setRetryNonce((count) => count + 1);
    };
    if (getVisibilityState() === "visible") {
      retryIfVisible();
      return;
    }
    return addDocumentListener("visibilitychange", retryIfVisible);
  }, [hiddenRetryPendingSrc, src]);

  if (failedSrc === src) {
    return (
      <span
        role="img"
        aria-label={alt}
        className={cn(
          "inline-flex items-center justify-center rounded-sm bg-muted text-[0.6rem] font-semibold leading-none text-muted-foreground",
          className,
        )}
      >
        {alt.slice(0, 1)}
      </span>
    );
  }
  return (
    // oxlint-disable-next-line nextjs/no-img-element
    <img
      key={`${src}:${retryNonce}`}
      src={src}
      alt={alt}
      className={className}
      onError={() => {
        if (
          typeof document !== "undefined" &&
          getVisibilityState() === "hidden" &&
          hiddenRetriedSrc !== src
        ) {
          setHiddenRetryPendingSrc(src);
        }
        setFailedSrc(src);
      }}
    />
  );
}
