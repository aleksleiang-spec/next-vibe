import { describe, expect, it } from "bun:test";

import {
  classifyPlayRejection,
  describeAudioSource,
  isOwnTeardownAbort,
} from "./audio-diagnostics";

function domError(name: string, message: string): Error {
  const error = new Error(message);
  error.name = name;
  return error;
}

it("reports HTTP audio resource timing without including the URL query", () => {
  const src = "https://example.test/fixture.mp3?private=fixture-only";
  const audio = {
    currentSrc: src,
    src,
    canPlayType: (): "probably" => "probably",
  };
  const report = describeAudioSource(audio, src);
  expect(report).toMatchObject({
    srcPrefix: "https://example.test/fixture.mp3",
    browserTransportDetail: {
      audioResource: { resourceTimingPhase: "unavailable" },
    },
  });
  expect(JSON.stringify(report)).not.toContain("fixture-only");
  expect(
    describeAudioSource(audio, "data:audio/mpeg;base64,QQ=="),
  ).not.toHaveProperty("browserTransportDetail");
});

it("uses the requested source when the player has already moved on", () => {
  const requested = "https://example.test/fixture.mp3";
  const current = "blob:https://example.test/next";
  const audio = {
    currentSrc: current,
    src: current,
    canPlayType: (): "probably" => "probably",
  };
  expect(describeAudioSource(audio, "/fixture.mp3", requested)).toMatchObject({
    browserTransportDetail: {
      audioResource: { resourceTimingPhase: "unavailable" },
    },
  });
});

it("reports only a bounded audio MIME type from a data URL", () => {
  const audio = {
    currentSrc: "",
    src: "",
    canPlayType: (): "probably" => "probably",
  };
  expect(
    describeAudioSource(audio, "data:audio/MPEG;unused=fixture-private;base64,QQ=="),
  ).toMatchObject({
    srcPrefix: "data:audio/mpeg;base64,",
    declaredMime: "audio/mpeg",
    canPlayDeclared: "probably",
  });
  expect(
    describeAudioSource(audio, "data:invalid-filename;base64,QQ=="),
  ).toMatchObject({
    declaredMime: null,
    canPlayDeclared: null,
  });
});

it("distinguishes a mislabeled response from an audio header without logging payload bytes", () => {
  const audio = {
    currentSrc: "",
    src: "",
    canPlayType: (): "probably" => "probably",
  };
  const mp3 = btoa("ID3-fixture-payload");
  const errorPage = btoa("<html>fixture-private");
  expect(
    describeAudioSource(audio, `data:audio/mpeg;base64,${mp3}`),
  ).toMatchObject({
    inlinePayloadKind: "id3",
  });
  const report = describeAudioSource(
    audio,
    `data:audio/mpeg;base64,${errorPage}`,
  );
  expect(report).toMatchObject({ inlinePayloadKind: "markup" });
  expect(JSON.stringify(report)).not.toContain(errorPage);
  expect(JSON.stringify(report)).not.toContain("fixture-private");
});

describe("isOwnTeardownAbort", () => {
  const abort = domError(
    "AbortError",
    "The play() request was interrupted by a call to pause().",
  );

  it("suppresses an AbortError caused by our own stop()", () => {
    expect(isOwnTeardownAbort(abort, true)).toBe(true);
  });

  it("keeps an AbortError we did not cause", () => {
    expect(isOwnTeardownAbort(abort, false)).toBe(false);
  });

  it("keeps non-abort rejections even after our stop()", () => {
    expect(
      isOwnTeardownAbort(domError("NotSupportedError", "no source"), true),
    ).toBe(false);
    expect(
      isOwnTeardownAbort(domError("NotAllowedError", "user gesture"), true),
    ).toBe(false);
  });

  it("keeps a missing error", () => {
    expect(isOwnTeardownAbort(null, true)).toBe(false);
  });
});

describe("classifyPlayRejection", () => {
  it("classifies AbortError as interrupted", () => {
    expect(classifyPlayRejection(domError("AbortError", "x"))).toBe(
      "interrupted",
    );
  });

  it("classifies NotAllowedError across Chrome, Safari, and Firefox messages as autoplay-policy", () => {
    expect(
      classifyPlayRejection(
        domError(
          "NotAllowedError",
          "play() can only be initiated by a user gesture.",
        ),
      ),
    ).toBe("autoplay-policy");
    expect(
      classifyPlayRejection(
        domError(
          "NotAllowedError",
          "The request is not allowed by the user agent or the platform in the current context, possibly because the user denied permission.",
        ),
      ),
    ).toBe("autoplay-policy");
    expect(
      classifyPlayRejection(
        domError(
          "Error",
          "play() failed because the user didn't interact with the document first.",
        ),
      ),
    ).toBe("autoplay-policy");
  });
});
