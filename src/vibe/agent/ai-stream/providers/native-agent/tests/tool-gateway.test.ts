import { afterEach, describe, expect, it } from "bun:test";
import assert from "node:assert/strict";
import {
  chmodSync,
  existsSync,
  lstatSync,
  mkdtempSync,
  rmdirSync,
} from "node:fs";
import { createConnection } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createInterface } from "node:readline";

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { tool } from "ai";
import type { WidgetData } from "next-vibe/core/utils/json";
import type { EndpointLogger } from "next-vibe/logger/types";
import type { CoreTool } from "next-vibe/platforms/ai/tools-loader";
import {
  MCPErrorCode,
  type MCPToolCallResult,
} from "next-vibe/platforms/mcp/types";
import { z } from "zod";

import {
  type RunToolGateway,
  type RunToolGatewayOptions,
  startRunToolGateway,
} from "../tool-gateway";

const noop = (): void => undefined;
const logger: EndpointLogger = {
  error: noop,
  info: noop,
  warn: noop,
  debug: noop,
  vibe: noop,
  isDebugEnabled: false,
};
const echo = tool({
  description: "Echo a message",
  inputSchema: z.object({ message: z.string() }),
});
const output = (text: string): MCPToolCallResult => ({
  content: [{ type: "text", text }],
});
const cleanup: Array<() => Promise<void> | void> = [];

afterEach(async () => {
  for (const close of cleanup.splice(0).reverse()) {
    await close();
  }
});

function runDirectory(): string {
  const dir = mkdtempSync(join(tmpdir(), "vibe-gw-"));
  cleanup.push(() => rmdirSync(dir));
  return dir;
}

async function start(
  runDir: string,
  options: Pick<RunToolGatewayOptions, "call"> &
    Partial<Pick<RunToolGatewayOptions, "tools" | "signal">>,
): Promise<RunToolGateway> {
  const gateway = await startRunToolGateway({
    runDir,
    logger,
    tools: { echo },
    ...options,
  });
  assert(gateway.success, !gateway.success ? gateway.message : undefined);
  cleanup.push(gateway.data.close);
  return gateway.data;
}

const responseSchema = z.object({
  jsonrpc: z.literal("2.0"),
  id: z.union([z.string(), z.number(), z.null()]),
  result: z.json().optional(),
  error: z.object({ code: z.number(), message: z.string() }).optional(),
});

type Response = z.infer<typeof responseSchema>;

function connect(socketPath: string): {
  socket: ReturnType<typeof createConnection>;
  closed: Promise<void>;
  received: Map<Response["id"], Response>;
  response(id: Response["id"]): Promise<Response>;
} {
  const socket = createConnection(socketPath);
  socket.on("error", noop);
  const closed = new Promise<void>((resolve) => socket.once("close", resolve));
  const reader = createInterface({ input: socket });
  const received = new Map<Response["id"], Response>();
  const pending = new Map<Response["id"], (value: Response) => void>();
  reader.on("line", (line) => {
    const reply = responseSchema.parse(JSON.parse(line));
    received.set(reply.id, reply);
    pending.get(reply.id)?.(reply);
    pending.delete(reply.id);
  });
  return {
    socket,
    closed,
    received,
    response: (id) => {
      const match = received.get(id);
      if (match) {
        return Promise.resolve(match);
      }
      return new Promise((resolve) => pending.set(id, resolve));
    },
  };
}

function request(
  id: string | number | undefined,
  method: string,
  params?: WidgetData,
): string {
  return `${JSON.stringify({ jsonrpc: "2.0", id, method, params })}\n`;
}

const initialize = request(0, "initialize", {
  protocolVersion: "2025-11-25",
  capabilities: {},
  clientInfo: { name: "test", version: "1.0.0" },
});

describe("native MCP gateway", () => {
  it("refuses a shared directory and skips startup if the run is already cancelled", async () => {
    const runDir = runDirectory();
    chmodSync(runDir, 0o755);
    const options = {
      runDir,
      logger,
      tools: { echo },
      call: () => Promise.resolve(output("unexpected")),
    };
    expect((await startRunToolGateway(options)).success).toBe(false);

    chmodSync(runDir, 0o700);
    const controller = new AbortController();
    controller.abort();
    expect(
      (await startRunToolGateway({ ...options, signal: controller.signal }))
        .success,
    ).toBe(false);
    expect(existsSync(join(runDir, "tools.sock"))).toBe(false);
  });

  it("lists and calls only the tools snapshotted for the run, through real MCP stdio", async () => {
    const runDir = runDirectory();
    const tools: Record<string, CoreTool> = { echo };
    Object.setPrototypeOf(tools, { inherited: echo });
    const called: string[] = [];
    const gateway = await start(runDir, {
      tools,
      call: ({
        name,
        tool: grantedTool,
        arguments: args,
        requestId,
        signal,
      }) => {
        expect(grantedTool).toBe(echo);
        expect(typeof requestId).toBe("number");
        expect(signal.aborted).toBe(false);
        called.push(name);
        return Promise.resolve(output(String(args.message)));
      },
    });
    tools.late = echo;
    expect(lstatSync(gateway.socketPath).mode & 0o777).toBe(0o600);

    const client = new Client({ name: "gateway-test", version: "1.0.0" });
    cleanup.push(() => client.close());
    await client.connect(
      new StdioClientTransport({
        command: gateway.mcpServer.command,
        args: gateway.mcpServer.args,
        cwd: runDir,
      }),
    );

    const { tools: catalog } = await client.listTools();
    expect(catalog.map(({ name }) => name)).toEqual(["echo"]);
    expect(catalog[0]).toMatchObject({
      name: "echo",
      description: "Echo a message",
      inputSchema: {
        type: "object",
        properties: { message: { type: "string" } },
        required: ["message"],
      },
    });
    expect(
      await client.callTool({ name: "echo", arguments: { message: "łódź" } }),
    ).toEqual(output("łódź"));
    for (const name of ["Echo", "inherited", "toString", "late"]) {
      expect(await client.callTool({ name })).toMatchObject({ isError: true });
    }
    expect(called).toEqual(["echo"]);

    await gateway.close();
    expect(existsSync(gateway.socketPath)).toBe(false);
  });

  it("closes admission while flushing the already admitted calls", async () => {
    const ready = Promise.withResolvers<void>();
    const release = Promise.withResolvers<void>();
    const called: Array<string | number> = [];
    const gateway = await start(runDirectory(), {
      call: async ({ requestId }) => {
        called.push(requestId);
        if (called.length === 2) {
          gateway.closeAdmission();
          ready.resolve();
        }
        await release.promise;
        return output(String(requestId));
      },
    });
    const client = connect(gateway.socketPath);
    client.socket.write(initialize);
    expect((await client.response(0)).error).toBeUndefined();

    client.socket.write(
      request("first", "tools/call", { name: "echo" }) +
        request("second", "tools/call", { name: "echo" }),
    );
    await ready.promise;

    let drained = false;
    const idle = gateway.waitForIdle().then(() => {
      drained = true;
    });
    client.socket.write(request("late", "tools/call", { name: "echo" }));
    expect((await client.response("late")).result).toMatchObject({
      isError: true,
      content: [
        { type: "text", text: expect.stringContaining("turn is ending") },
      ],
    });
    expect(drained).toBe(false);

    release.resolve();
    await idle;
    expect((await client.response("first")).result).toEqual(output("first"));
    expect((await client.response("second")).result).toEqual(output("second"));
    expect(called).toEqual(["first", "second"]);
  });

  it("propagates MCP cancellation and run abort to active calls", async () => {
    const controller = new AbortController();
    const started = Promise.withResolvers<AbortSignal>();
    const next = Promise.withResolvers<AbortSignal>();
    const gateway = await start(runDirectory(), {
      signal: controller.signal,
      call: async ({ requestId, signal }) => {
        const aborted = new Promise<void>((resolve) =>
          signal.addEventListener("abort", () => resolve(), { once: true }),
        );
        (requestId === 1 ? started : next).resolve(signal);
        await aborted;
        return output("cancelled");
      },
    });
    const client = connect(gateway.socketPath);
    client.socket.write(
      initialize + request(1, "tools/call", { name: "echo" }),
    );
    const first = await started.promise;
    client.socket.write(
      request(undefined, "notifications/cancelled", { requestId: 1 }),
    );
    await gateway.waitForIdle();
    expect(first.aborted).toBe(true);
    expect(client.received.has(1)).toBe(false);

    client.socket.write(request(2, "tools/call", { name: "echo" }));
    const second = await next.promise;
    controller.abort();
    await Promise.all([gateway.close(), client.closed]);
    expect(second.aborted).toBe(true);
    expect(existsSync(gateway.socketPath)).toBe(false);
  });

  it("handles split UTF-8, rejects malformed frames, and bounds unterminated input", async () => {
    const gateway = await start(runDirectory(), {
      call: ({ arguments: args }) =>
        Promise.resolve(output(String(args.message))),
    });
    const client = connect(gateway.socketPath);
    client.socket.write("broken\n" + initialize);
    expect((await client.response(null)).error?.code).toBe(
      MCPErrorCode.PARSE_ERROR,
    );
    expect((await client.response(0)).error).toBeUndefined();

    const call = Buffer.from(
      request(1, "tools/call", { name: "echo", arguments: { message: "🌊" } }),
    );
    const split = call.indexOf(Buffer.from("🌊")) + 1;
    await new Promise<void>((resolve) =>
      client.socket.write(call.subarray(0, split), () => resolve()),
    );
    client.socket.write(call.subarray(split));
    expect((await client.response(1)).result).toEqual(output("🌊"));

    const block = Buffer.alloc(64 * 1024, 0x61);
    for (let index = 0; index < 64; index++) {
      await new Promise<void>((done) =>
        client.socket.write(block, () => done()),
      );
    }
    client.socket.write("a");
    await client.closed;
    expect(existsSync(gateway.socketPath)).toBe(true);
  });
});
