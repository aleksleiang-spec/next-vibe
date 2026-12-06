import { expect, it, mock } from "bun:test";
import type { LanguageModelV4StreamPart } from "@ai-sdk/provider";
import { tool } from "ai";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { z } from "zod";

import { scopedTranslation } from "../../../stream/i18n";
import { NativeGatewayPump } from "../gateway-pump";

const { t } = scopedTranslation.scopedT(defaultLocale);

for (const requiresConfirmation of [false, true]) {
  it(`persists gateway call and result with approval=${requiresConfirmation}`, async () => {
    const work = mock(async (): Promise<{ taskId: string }> => ({
      taskId: "task-1",
    }));
    const offered = tool({
      inputSchema: z.object({ source: z.string() }),
      execute: work,
    });
    const pump = new NativeGatewayPump({ example: offered }, [], "run", t);
    const call = Promise.withResolvers<string>();
    const returned = Promise.withResolvers<LanguageModelV4StreamPart>();
    const endTurn = mock((): void => undefined);
    const dispatched = pump.dispatch({
      request: {
        tool: offered,
        name: "example",
        arguments: { source: "user" },
        requestId: 1,
        signal: new AbortController().signal,
      },
      emit: (part): void => {
        if (part.type === "tool-call") {
          call.resolve(part.toolCallId);
        } else {
          returned.resolve(part);
        }
      },
      endTurn,
    });
    const id = await call.promise;
    expect(id).toBe("run:1");
    expect(work).not.toHaveBeenCalled();
    pump.acknowledgeCall(id, requiresConfirmation);
    const output = await returned.promise;
    expect(output.type).toBe("tool-result");
    expect(work).toHaveBeenCalledTimes(requiresConfirmation ? 0 : 1);
    expect(pump.acknowledgeResult(id, false)).toBe(true);
    const reply = await dispatched;
    expect(reply.content[0]).toMatchObject({
      type: "text",
      text: expect.stringContaining(
        requiresConfirmation ? "waiting_for_confirmation" : "task-1",
      ),
    });
    expect(endTurn).toHaveBeenCalledTimes(requiresConfirmation ? 1 : 0);
  });
}

it("does not execute an unacknowledged tool after cancellation", async () => {
  const controller = new AbortController();
  const work = mock((): string => "ok");
  const offered = tool({ inputSchema: z.object({}), execute: work });
  const pump = new NativeGatewayPump({ example: offered }, [], "run", t);
  const dispatched = pump.dispatch({
    request: {
      tool: offered,
      name: "example",
      arguments: {},
      requestId: 1,
      signal: controller.signal,
    },
    emit: (): void => controller.abort(),
    endTurn: (): void => undefined,
  });
  expect((await dispatched).isError).toBe(true);
  expect(work).not.toHaveBeenCalled();
});
