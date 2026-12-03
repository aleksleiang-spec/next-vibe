// Fake `claude -p --output-format stream-json --include-partial-messages` for the native agent provider tests.
// Reads the prompt from stdin, echoes what it got, runs one fake Bash tool and reports usage and cost.
// Prompt "HOLD" never ends (cancel tests); prompt "FAIL" ends with an error result.
import { readFileSync, writeFileSync } from "node:fs";

const args = process.argv.slice(2);
const after = (flag) => args[args.indexOf(flag) + 1];
const session = after("--session-id");
const prompt = readFileSync(0, "utf-8");
const system = readFileSync(after("--append-system-prompt-file"), "utf-8");
if (process.env.FAKE_CLAUDE_ARGS_OUT) {
  writeFileSync(
    process.env.FAKE_CLAUDE_ARGS_OUT,
    JSON.stringify({ args, prompt, system, cwd: process.cwd() }),
  );
}
const write = (type, fields) =>
  process.stdout.write(`${JSON.stringify({ type, session_id: session, ...fields })}\n`);
const streamEvent = (event) => write("stream_event", { event });
const usage = {
  input_tokens: 10,
  output_tokens: 5,
  cache_read_input_tokens: 100,
  cache_creation_input_tokens: 20,
  cache_creation: { ephemeral_1h_input_tokens: 20 },
};

write("system", { subtype: "init", model: after("--model") });
streamEvent({ type: "message_start" });
streamEvent({ type: "content_block_start", index: 0, content_block: { type: "text" } });
streamEvent({ type: "content_block_delta", index: 0, delta: { type: "text_delta", text: "Running ls." } });
streamEvent({ type: "content_block_stop", index: 0 });
write("assistant", {
  uuid: "a1",
  message: {
    id: "m1",
    content: [
      { type: "text", text: "Running ls." },
      { type: "tool_use", id: "tu1", name: "Bash", input: { command: "ls" } },
    ],
    usage,
  },
});
if (prompt === "HOLD") {
  setInterval(() => undefined, 500);
} else {
  write("user", {
    uuid: "u1",
    message: { content: [{ type: "tool_result", tool_use_id: "tu1", content: "file.txt", is_error: false }] },
  });
  if (prompt === "FAIL") {
    write("result", { subtype: "error_max_budget_usd", is_error: true, result: "Budget exceeded", total_cost_usd: 0.5 });
  } else {
    streamEvent({ type: "message_start" });
    streamEvent({ type: "content_block_start", index: 0, content_block: { type: "text" } });
    streamEvent({ type: "content_block_delta", index: 0, delta: { type: "text_delta", text: `Got: ${prompt.length}` } });
    streamEvent({ type: "content_block_stop", index: 0 });
    write("assistant", { uuid: "a2", message: { id: "m2", content: [{ type: "text", text: `Got: ${prompt.length}` }], usage } });
    write("result", {
      subtype: "success",
      is_error: false,
      result: `Got: ${prompt.length}`,
      total_cost_usd: 0.25,
      usage: { ...usage, input_tokens: 20, output_tokens: 10 },
    });
  }
}
