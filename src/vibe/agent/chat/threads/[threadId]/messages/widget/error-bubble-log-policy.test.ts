import { describe, expect, it } from "bun:test";
import {
  isClientOperationalOutcome,
  OperationalOutcome,
} from "next-vibe/logger/operational-outcomes";

import { StreamErrorType } from "../../../../../ai-stream/repository/core/constants";
import { classifyErrorBubbleLog } from "./error-bubble-log-policy";

describe("classifyErrorBubbleLog", () => {
  it("counts server-persisted CONTENT_FILTERED bubbles as a client operational outcome", () => {
    expect(
      classifyErrorBubbleLog({
        errorType: StreamErrorType.CONTENT_FILTERED,
        isCreditRefusal: false,
        isLocalOnly: false,
      }),
    ).toEqual({
      level: "info",
      message: OperationalOutcome.CONTENT_FILTER_BUBBLE_SHOWN,
    });
    expect(
      isClientOperationalOutcome(
        OperationalOutcome.CONTENT_FILTER_BUBBLE_SHOWN,
      ),
    ).toBe(true);
  });

  it("keeps local-only CONTENT_FILTERED bubbles at warn and real stream/HTTP errors at error", () => {
    expect(
      classifyErrorBubbleLog({
        errorType: StreamErrorType.CONTENT_FILTERED,
        isCreditRefusal: false,
        isLocalOnly: true,
      }),
    ).toEqual({
      level: "warn",
      message: "Chat: Error message bubble shown to user",
    });
    expect(
      classifyErrorBubbleLog({
        errorType: StreamErrorType.STREAM_ERROR,
        isCreditRefusal: false,
        isLocalOnly: false,
      }),
    ).toEqual({
      level: "error",
      message: "Chat: Error message bubble shown to user",
    });
    expect(
      classifyErrorBubbleLog({
        errorType: "HTTP_ERROR",
        isCreditRefusal: false,
        isLocalOnly: true,
      }),
    ).toEqual({
      level: "error",
      message: "Chat: Error message bubble shown to user",
    });
  });

  it("keeps credit refusals at info on the standard bubble message", () => {
    expect(
      classifyErrorBubbleLog({
        errorType: StreamErrorType.STREAM_ERROR,
        isCreditRefusal: true,
        isLocalOnly: false,
      }),
    ).toEqual({
      level: "info",
      message: "Chat: Error message bubble shown to user",
    });
  });

  it("logs expected HTTP_ERROR client failures (verified captive-portal intercepts) at info while keeping other local HTTP errors at error", () => {
    expect(
      classifyErrorBubbleLog({
        errorType: "HTTP_ERROR",
        isCreditRefusal: false,
        isLocalOnly: true,
        isExpectedClientFailure: true,
      }),
    ).toEqual({
      level: "info",
      message: "Chat: Error message bubble shown to user",
    });
    expect(
      classifyErrorBubbleLog({
        errorType: StreamErrorType.STREAM_ERROR,
        isCreditRefusal: false,
        isLocalOnly: true,
        isExpectedClientFailure: true,
      }),
    ).toEqual({
      level: "error",
      message: "Chat: Error message bubble shown to user",
    });
  });

  it("logs local HTTP_ERROR bubbles already reported by callApi transport at info while keeping unreported and server errors at error", () => {
    expect(
      classifyErrorBubbleLog({
        errorType: "HTTP_ERROR",
        isCreditRefusal: false,
        isLocalOnly: true,
        isReportedByTransport: true,
      }),
    ).toEqual({
      level: "info",
      message: "Chat: Error message bubble shown to user",
    });
    expect(
      classifyErrorBubbleLog({
        errorType: "HTTP_ERROR",
        isCreditRefusal: false,
        isLocalOnly: false,
        isReportedByTransport: true,
      }),
    ).toEqual({
      level: "error",
      message: "Chat: Error message bubble shown to user",
    });
    expect(
      classifyErrorBubbleLog({
        errorType: StreamErrorType.STREAM_ERROR,
        isCreditRefusal: false,
        isLocalOnly: true,
        isReportedByTransport: true,
      }),
    ).toEqual({
      level: "error",
      message: "Chat: Error message bubble shown to user",
    });
  });
});
