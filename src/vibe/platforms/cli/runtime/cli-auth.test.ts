import { once } from "node:events";
import { createServer, type Socket } from "node:net";

import { expect, test } from "bun:test";

test("coding-agent reports an unresponsive database before dispatch", async () => {
  const sockets = new Set<Socket>();
  const database = createServer((socket) => {
    sockets.add(socket);
    socket.once("close", () => sockets.delete(socket));
  });
  database.listen(0, "127.0.0.1");
  await once(database, "listening");

  try {
    const address = database.address();
    expect(address).not.toBeNull();
    if (!address || typeof address === "string") {
      return;
    }

    const command = Bun.spawn(
      [
        process.execPath,
        "src/vibe/platforms/cli/vibe-runtime.ts",
        "--locale=en-US",
        "coding-agent",
        "--promptFile=missing-coding-agent-task.md",
      ],
      {
        env: {
          ...process.env,
          DATABASE_URL: `postgres://postgres@127.0.0.1:${address.port}/postgres`,
        },
        stdout: "pipe",
        stderr: "pipe",
        signal: AbortSignal.timeout(8000),
      },
    );
    const [exitCode, output, errors] = await Promise.all([
      command.exited,
      new Response(command.stdout).text(),
      new Response(command.stderr).text(),
    ]);

    expect(exitCode).toBe(1);
    expect(output).toContain("Database error while fetching CLI user");
    expect(output + errors).not.toContain("User public lacks required roles");
    expect(output + errors).not.toContain("Cannot read task file");
  } finally {
    for (const socket of sockets) {
      socket.destroy();
    }
    database.close();
  }
}, 10_000);
