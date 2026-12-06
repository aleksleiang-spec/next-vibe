import { CallbackMode } from "next-vibe/execute-tool/constants";
import { describe, expect, it } from "vitest";

import { getDefinitionOpenState } from "./tool-open-state";

/** Prod 2026-12-04: execute-tool approve call to cortex-edit, as stored. */
const waitingApprove = {
  isPartial: false,
  result: {
    result: { status: "waiting_for_confirmation", toolName: "cortex-edit" },
  },
  status: "completed" as const,
  callbackMode: CallbackMode.APPROVE,
  waitingForConfirmation: true,
};

describe("getDefinitionOpenState", () => {
  it("keeps a call waiting for confirmation open for a defaultExpanded: false tool", () => {
    expect(getDefinitionOpenState(false, waitingApprove)).toBe(true);
  });

  it("keeps a waiting call open for a defaultExpanded: true tool", () => {
    expect(getDefinitionOpenState(true, waitingApprove)).toBe(true);
  });

  it("folds a finished defaultExpanded: false tool", () => {
    expect(
      getDefinitionOpenState(false, {
        ...waitingApprove,
        waitingForConfirmation: false,
      }),
    ).toBe(false);
  });

  it("opens a finished defaultExpanded: true tool, not a running one", () => {
    expect(
      getDefinitionOpenState(true, {
        ...waitingApprove,
        waitingForConfirmation: false,
      }),
    ).toBe(true);
    expect(
      getDefinitionOpenState(true, {
        isPartial: false,
        callbackMode: CallbackMode.WAIT,
        waitingForConfirmation: false,
      }),
    ).toBe(false);
  });

  it("keeps a backgrounded defaultExpanded: true tool folded", () => {
    expect(
      getDefinitionOpenState(true, {
        isPartial: false,
        result: { taskId: "t" },
        callbackMode: CallbackMode.WAKE_UP,
        waitingForConfirmation: false,
      }),
    ).toBe(false);
  });

  it("leaves tools without defaultExpanded alone", () => {
    expect(getDefinitionOpenState(undefined, waitingApprove)).toBeNull();
  });
});
