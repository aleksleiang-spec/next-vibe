import { expect, it, mock, spyOn } from "bun:test";

import { makeHeadlessContext } from "../../core/execution-context";
import { defaultLocale } from "../../core/i18n/core/config";
import type { JwtPrivatePayloadType } from "../../identity/auth/types";
import { UserPermissionRole } from "../../identity/roles/enum";
import { createEndpointLogger } from "../../logger/server";
import { scopedTranslation } from "../../platforms/ai/i18n";
import { Platform } from "../../platforms/platforms";
import { RemoteConnectionRepository } from "../../remote-connection/repository";
import { CallbackMode } from "../constants";
import { ControlSignals } from "./control-signals";
import { PendingCalls } from "./pending-calls";
import { RemoteDispatch } from "./remote";
import { ResultSignals } from "./result-signals";
import * as remoteEvents from "./transport/events";

const user: JwtPrivatePayloadType = {
  isPublic: false,
  id: "00000000-0000-4000-8000-000000000001",
  leadId: "00000000-0000-4000-8000-000000000002",
  roles: [UserPermissionRole.CUSTOMER],
};

it.each(["caller closes", "peer responds"])(
  "settles a remote AI WAIT on the first real event when %s",
  async (event) => {
    const controller = new AbortController();
    const emitted = Promise.withResolvers<string>();
    const reply = Promise.withResolvers<{
      status: "completed";
      output: { fixture: boolean };
    }>();
    const cancel = mock();
    const lookup = spyOn(
      RemoteConnectionRepository,
      "getConnectionTransportForInstance",
    ).mockResolvedValue({
      transportMode: "reverse-ws",
      remoteTransportMode: "direct-http",
      remoteUrl: "https://example.test",
      localUrl: null,
      token: null,
      leadId: user.leadId,
      isReverseEntry: true,
    });
    const subscribe = spyOn(ResultSignals, "subscribe").mockReturnValue({
      ready: Promise.resolve(),
      signal: reply.promise,
      lost: Promise.withResolvers<never>().promise,
      cancel,
    });
    const emit = spyOn(remoteEvents, "emitToolRequest").mockImplementation(
      ({ callId }): Promise<void> => {
        emitted.resolve(callId);
        return Promise.resolve();
      },
    );
    const logger = createEndpointLogger(false, defaultLocale);
    const warn = spyOn(logger, "warn").mockImplementation(() => undefined);
    const deliver = spyOn(ControlSignals, "deliver").mockImplementation(
      () => undefined,
    );
    const { t } = scopedTranslation.scopedT(defaultLocale);
    let id: string | undefined;
    try {
      const dispatch = RemoteDispatch.dispatch({
        ctx: {
          user,
          toolName: "ai-stream",
          locale: defaultLocale,
          logger,
          t,
          toolExecutionContext: makeHeadlessContext(
            controller.signal,
            undefined,
            "UTC",
          ),
          resolvedModelId: null,
          platform: Platform.NEXT_API,
        },
        data: {
          toolName: "ai-stream",
          callbackMode: CallbackMode.WAIT,
          input: {},
        },
        input: {},
        instanceId: "fixture-peer",
      });
      id = await emitted.promise;
      expect(PendingCalls.get(id)).not.toBeNull();
      if (event === "caller closes") {
        controller.abort();
        // Same tick as the stop: the peer is told to stop its execution
        // (and with it the upstream provider stream of a relayed AI turn).
        expect(deliver).toHaveBeenCalledTimes(1);
        expect(deliver).toHaveBeenCalledWith(
          id,
          "cancel",
          user,
          logger,
          "fixture-peer",
        );
      } else {
        reply.resolve({ status: "completed", output: { fixture: true } });
      }
      expect(await dispatch).toMatchObject({
        kind: "return",
        value: { success: event === "peer responds" },
      });
      expect(cancel).toHaveBeenCalledTimes(1);
      expect(PendingCalls.get(id)).toBeNull();
      // A call that finished is never cancelled on the peer, even if the
      // caller aborts afterwards.
      controller.abort();
      expect(deliver).toHaveBeenCalledTimes(event === "caller closes" ? 1 : 0);
    } finally {
      controller.abort();
      if (id) {
        PendingCalls.discard(id);
      }
      lookup.mockRestore();
      subscribe.mockRestore();
      emit.mockRestore();
      warn.mockRestore();
      deliver.mockRestore();
    }
  },
);

it("aborts a received WAIT call when its remote caller cancels", async () => {
  const logger = createEndpointLogger(false, defaultLocale);
  const info = spyOn(logger, "info").mockImplementation(() => undefined);
  const signal = Promise.withResolvers<"cancel" | "detach" | "wakeUp">();
  const cancel = mock();
  const subscribe = spyOn(ControlSignals, "subscribe").mockReturnValue({
    ready: Promise.resolve(),
    signal: signal.promise,
    lost: Promise.withResolvers<never>().promise,
    cancel,
  });
  const deliver = spyOn(ControlSignals, "deliver").mockImplementation(
    () => undefined,
  );
  try {
    const controller = new AbortController();
    const stop = ControlSignals.abortOnCancel(
      "call-1",
      user,
      logger,
      controller,
    );
    expect(subscribe).toHaveBeenCalledWith("call-1", user, logger);

    // The bridge hands the peer's event to the route, which re-publishes it
    // on this instance's bus for the running call's subscription.
    ControlSignals.relayFromPeer({
      payload: { callId: "call-1", action: "cancel" },
      user,
      logger,
    });
    expect(deliver).toHaveBeenCalledWith("call-1", "cancel", user, logger);

    signal.resolve("cancel");
    await signal.promise;
    await Promise.resolve();
    expect(controller.signal.aborted).toBe(true);
    stop();
    expect(cancel).toHaveBeenCalledTimes(1);
  } finally {
    info.mockRestore();
    subscribe.mockRestore();
    deliver.mockRestore();
  }
});

it("leaves a received call running on detach or wakeUp", async () => {
  const logger = createEndpointLogger(false, defaultLocale);
  const signal = Promise.withResolvers<"cancel" | "detach" | "wakeUp">();
  const subscribe = spyOn(ControlSignals, "subscribe").mockReturnValue({
    ready: Promise.resolve(),
    signal: signal.promise,
    lost: Promise.withResolvers<never>().promise,
    cancel: mock(),
  });
  try {
    const controller = new AbortController();
    ControlSignals.abortOnCancel("call-2", user, logger, controller);
    signal.resolve("detach");
    await signal.promise;
    await Promise.resolve();
    expect(controller.signal.aborted).toBe(false);
  } finally {
    subscribe.mockRestore();
  }
});
