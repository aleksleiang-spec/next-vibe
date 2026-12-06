/**
 * Standalone MCP stdio entry point. The run owner holds all tool and protocol state.
 * Keep this process a byte-transparent pipe with backpressure in both directions.
 */
import { createConnection } from "node:net";

const socketPath = process.argv[2];
if (!socketPath) {
  process.stderr.write("Usage: bun mcp-bridge.ts <socket>\n");
  process.exitCode = 1;
} else {
  const socket = createConnection(socketPath);
  const failBridge = (error: Error): void => {
    process.stderr.write(`MCP bridge: ${error.message}\n`);
    process.exitCode = 1;
    socket.destroy();
  };

  socket.on("error", failBridge);
  process.stdin.on("error", failBridge);
  process.stdout.on("error", failBridge);
  socket.once("connect", () => {
    process.stdin.pipe(socket);
    socket.pipe(process.stdout, { end: false });
  });
  socket.once("close", () => {
    process.stdin.unpipe(socket);
    process.stdin.pause();
  });
}
