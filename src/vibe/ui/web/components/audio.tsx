"use client";

import { audioPlaybackHref } from "next-vibe/agent/chat/storage/audio-playback-url";
import type { JSX } from "react";

type AudioProps = React.AudioHTMLAttributes<HTMLAudioElement> & {
  track?: React.TrackHTMLAttributes<HTMLTrackElement>;
};

export function Audio({
  track,
  children,
  src,
  ...props
}: AudioProps): JSX.Element {
  return (
    // oxlint-disable-next-line jsx-a11y/media-has-caption -- The caller supplies the source when captions are available.
    <audio
      {...props}
      src={typeof src === "string" ? audioPlaybackHref(src) : src}
    >
      {track?.src?.trim() ? <track kind="captions" {...track} /> : null}
      {children}
    </audio>
  );
}
