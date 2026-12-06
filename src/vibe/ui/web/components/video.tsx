"use client";

import type { JSX } from "react";

type VideoProps = React.VideoHTMLAttributes<HTMLVideoElement> & {
  track?: React.TrackHTMLAttributes<HTMLTrackElement>;
};

export function Video({ track, children, ...props }: VideoProps): JSX.Element {
  return (
    // oxlint-disable-next-line jsx-a11y/media-has-caption -- The caller supplies the source when captions are available.
    <video {...props}>
      {track?.src?.trim() ? <track kind="captions" {...track} /> : null}
      {children}
    </video>
  );
}
