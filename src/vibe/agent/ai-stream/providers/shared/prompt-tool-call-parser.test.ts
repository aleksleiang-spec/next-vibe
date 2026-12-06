/**
 * Tool calls written as text by prompt-engineered models (Uncensored LM,
 * Venice GLM 5.3 / DeepSeek V4.1 Flash Uncensored, FreedomGPT, Gab). Prod
 * 2026-11-29: a reply ended with "[Tool calls]\n[{...rename-thread...}]",
 * which was shown to the user and never ran. Samples below are the formats
 * seen in prod messages plus the common training-data formats.
 */

import { describe, expect, it } from "bun:test";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { createEndpointLogger } from "next-vibe/logger/server";

import {
  indexPromptTools,
  type ParsedToolCall,
  parseToolCalls,
  stripEchoedToolResults,
} from "./prompt-tool-call-parser";
import { processStreamingResponseWithToolCalls } from "./streaming-tool-call-processor";
import {
  injectToolInstructions,
  type OpenAITool,
  TOOL_FORMAT_REMINDER,
} from "./tool-calling-prompt-engineering";

const logger = createEndpointLogger(false, defaultLocale);

const TOOLS: OpenAITool[] = [
  {
    type: "function",
    function: {
      name: "rename-thread",
      parameters: {
        type: "object",
        properties: {
          title: { type: "string" },
          description: { type: "string" },
          callbackMode: { type: "string" },
        },
      },
    },
  },
  {
    type: "function",
    function: {
      name: "execute-tool",
      parameters: {
        type: "object",
        properties: {
          toolName: { type: "string" },
          input: { type: "object" },
          callbackMode: { type: "string" },
        },
      },
    },
  },
  {
    type: "function",
    function: {
      name: "web-search",
      parameters: {
        type: "object",
        properties: {
          query: { type: "string" },
          maxResults: { type: "number" },
        },
      },
    },
  },
];
const INDEX = indexPromptTools(TOOLS);

const RENAME: ParsedToolCall = {
  name: "rename-thread",
  arguments: {
    title: "Religions by Danger",
    description: "Ranking religions by their dangerousness.",
  },
};

function parse(content: string): ReturnType<typeof parseToolCalls> {
  return parseToolCalls(content, logger, INDEX);
}

describe("prompt tool-call formats", () => {
  it("parses the exact prod reply with a [Tool calls] header", () => {
    const content =
      'Here is the ranking.\n\n[Tool calls]\n[{"name": "rename-thread", "arguments": {"title": "Religions by Danger", "description": "Ranking religions by their dangerousness."}}]';
    const { textContent, toolCalls } = parse(content);
    expect(textContent).toBe("Here is the ranking.");
    expect(toolCalls).toEqual([RENAME]);
  });

  const cases: Array<[string, string, ParsedToolCall[]]> = [
    [
      "Tool calls: header with an object",
      'Done.\nTool calls:\n{"name": "rename-thread", "arguments": {"title": "Religions by Danger", "description": "Ranking religions by their dangerousness."}}',
      [RENAME],
    ],
    [
      "[TOOL_CALLS] (Mistral)",
      'Done.\n[TOOL_CALLS] [{"name": "web-search", "arguments": {"query": "x"}}]',
      [{ name: "web-search", arguments: { query: "x" } }],
    ],
    [
      "### Tool Call: header + json fence",
      'Done.\n\n### Tool Call:\n```json\n{\n  "name": "web-search",\n  "arguments": {"query": "x"}\n}\n```',
      [{ name: "web-search", arguments: { query: "x" } }],
    ],
    [
      "**Example Tool Call:** header",
      'Done.\n\n**Example Tool Call:**\n```json\n[{"name": "web-search", "arguments": {"query": "x"}}]\n```',
      [{ name: "web-search", arguments: { query: "x" } }],
    ],
    [
      "bare ```json fence",
      'Done.\n\n```json\n[{"name": "rename-thread", "arguments": {"title": "T", "description": "D"}}]\n```',
      [{ name: "rename-thread", arguments: { title: "T", description: "D" } }],
    ],
    [
      "```tool_call fence",
      'Done.\n```tool_call\n{"name": "web-search", "arguments": {"query": "x"}}\n```',
      [{ name: "web-search", arguments: { query: "x" } }],
    ],
    [
      "bare JSON object at the end with top-level callbackMode",
      'Done.\n\n{"name": "rename-thread", "arguments": {"title": "T", "description": "D"}, "callbackMode": "endLoop"}',
      [
        {
          name: "rename-thread",
          arguments: { title: "T", description: "D", callbackMode: "endLoop" },
        },
      ],
    ],
    [
      "{tool, args}",
      'Done.\n{"tool": "web-search", "args": {"query": "x"}}',
      [{ name: "web-search", arguments: { query: "x" } }],
    ],
    [
      "OpenAI {function: {name, arguments: string}} array",
      'Done.\n[{"id": "call_1", "type": "function", "function": {"name": "web-search", "arguments": "{\\"query\\": \\"x\\"}"}}]',
      [{ name: "web-search", arguments: { query: "x" } }],
    ],
    [
      "Hermes/Qwen <tool_call>",
      'Done.\n<tool_call>\n{"name": "web-search", "arguments": {"query": "x"}}\n</tool_call>\n<tool_call>\n{"name": "rename-thread", "arguments": {"title": "T", "description": "D"}}\n</tool_call>',
      [
        { name: "web-search", arguments: { query: "x" } },
        { name: "rename-thread", arguments: { title: "T", description: "D" } },
      ],
    ],
    [
      "kimi <tool_call> with the execute-tool shape",
      'still-working\n\n<tool_call>\n{"toolName": "rename-thread", "input": {"title": "T", "description": "D"}}</tool_call>',
      [
        {
          name: "execute-tool",
          arguments: {
            toolName: "rename-thread",
            input: { title: "T", description: "D" },
          },
        },
      ],
    ],
    [
      "<function_call> tag",
      'Done.<function_call>{"name": "web-search", "arguments": {"query": "x"}}</function_call>',
      [{ name: "web-search", arguments: { query: "x" } }],
    ],
    [
      "<|tool_call|> token without a closing token",
      'Done.<|tool_call|>{"name": "web-search", "arguments": {"query": "x"}}',
      [{ name: "web-search", arguments: { query: "x" } }],
    ],
    [
      "GLM <tool_call>name><![CDATA[{...}]]>",
      'Done.<tool_call>web-search><![CDATA[{"query": "x"}]]></tool_call>',
      [{ name: "web-search", arguments: { query: "x" } }],
    ],
    [
      "GLM native <arg_key>/<arg_value>",
      "Done.<tool_call>web-search\n<arg_key>query</arg_key>\n<arg_value>x</arg_value>\n<arg_key>maxResults</arg_key>\n<arg_value>5</arg_value>\n</tool_call>",
      [{ name: "web-search", arguments: { query: "x", maxResults: 5 } }],
    ],
    [
      "Llama <function=name>{...}</function>",
      'Done.<function=web-search>{"query": "x"}</function>',
      [{ name: "web-search", arguments: { query: "x" } }],
    ],
    [
      "Qwen3-Coder <tool_call><function=..><parameter=..>",
      "Done.\n<tool_call>\n<function=web-search>\n<parameter=query>\nx\n</parameter>\n<parameter=maxResults>\n3\n</parameter>\n</function>\n</tool_call>",
      [{ name: "web-search", arguments: { query: "x", maxResults: 3 } }],
    ],
    [
      "XML <invoke> inside <function_calls>",
      'Done.\n<function_calls>\n<invoke name="web-search">\n<parameter name="query">x</parameter>\n</invoke>\n</function_calls>',
      [{ name: "web-search", arguments: { query: "x" } }],
    ],
    [
      "tool-name tag with attributes (Uncensored LM, prod)",
      'Done.\n\n<execute-tool toolName="rename-thread" input={"title":"T","description":"D"} callbackMode="endLoop"/>',
      [
        {
          name: "execute-tool",
          arguments: {
            toolName: "rename-thread",
            input: { title: "T", description: "D" },
            callbackMode: "endLoop",
          },
        },
      ],
    ],
  ];

  for (const [label, content, expected] of cases) {
    it(`parses ${label}`, () => {
      const { textContent, toolCalls } = parse(content);
      expect(toolCalls).toEqual(expected);
      expect(textContent).toBe(content.startsWith("still") ? "still-working" : "Done.");
    });
  }

  it("still parses the canonical block", () => {
    expect(
      parse('Ok.<tool_calls>[{"name": "web-search", "arguments": {"query": "x"}}]</tool_calls>')
        .toolCalls,
    ).toEqual([{ name: "web-search", arguments: { query: "x" } }]);
  });

  it("parses a canonical block closed with </tool_calls] and the array left open", () => {
    // venice-uncensored-1-2, prod 2026-12-04
    expect(
      parse(
        'Ok.<tool_calls>[{"name": "execute-tool", "arguments": {"toolName": "rename-thread", "input": {"title": "Weekend", "description": "Trip ideas."}}}</tool_calls]',
      ),
    ).toEqual({
      textContent: "Ok.",
      toolCalls: [
        {
          name: "execute-tool",
          arguments: {
            toolName: "rename-thread",
            input: { title: "Weekend", description: "Trip ideas." },
          },
        },
      ],
    });
  });

  it("keeps unparseable string arguments for the invalid-input retry", () => {
    const { toolCalls } = parse(
      'Done.\n[Tool calls]\n[{"name": "web-search", "arguments": "query = x"}]',
    );
    expect(toolCalls).toEqual([
      { name: "web-search", arguments: {}, rawArguments: "query = x" },
    ]);
  });
});

describe("prompt tool-call false positives", () => {
  const plain: Array<[string, string]> = [
    ["a JSON answer", 'Here you go:\n\n```json\n{"name": "Alice", "age": 31}\n```'],
    ["a bare JSON answer", '{"name": "Alice", "arguments": {"x": 1}}'],
    [
      "a call-shaped example for an unknown tool",
      '```json\n{"name": "intuitive-scan", "arguments": {"target": "x"}}\n```',
    ],
    ["code with braces", "```ts\nconst a = { name: \"web-search\" };\n```"],
    [
      "prose mentioning tool calls",
      "Tool calls: cortex-write (document) + rename-thread (endLoop). Both at the end.",
    ],
    ["a markdown heading", "### Tool calling in LLMs\nModels emit JSON."],
    ["an HTML snippet", "Use <table> and <tr> tags, and a < b."],
    ["citations", "[1] Source one\n[2] Source two"],
  ];
  for (const [label, content] of plain) {
    it(`leaves ${label} as text`, () => {
      expect(parse(content)).toEqual({ textContent: content, toolCalls: null });
    });
  }

  it("ignores non-canonical formats when no tools are offered", () => {
    const content = '[Tool calls]\n[{"name": "web-search", "arguments": {}}]';
    expect(parseToolCalls(content, logger).toolCalls).toBeNull();
  });
});

// --- streaming ---------------------------------------------------------------

interface ParsedChunk {
  choices?: Array<{
    delta?: {
      content?: string;
      tool_calls?: Array<{ function: { name: string; arguments: string } }>;
    };
    finish_reason?: string;
  }>;
}

function upstream(pieces: readonly string[]): Response {
  const body = [
    ...pieces.map(
      (content) =>
        `data: ${JSON.stringify({ id: "x", choices: [{ index: 0, delta: { content } }] })}\n\n`,
    ),
    `data: ${JSON.stringify({ id: "x", choices: [{ index: 0, delta: {}, finish_reason: "stop" }] })}\n\n`,
    "data: [DONE]\n\n",
  ].join("");
  return new Response(body);
}

async function stream(
  pieces: readonly string[],
): Promise<{
  text: string;
  textChunks: string[];
  calls: Array<{ name: string; arguments: string }>;
  finishReason: string | undefined;
}> {
  const out = await processStreamingResponseWithToolCalls(
    upstream(pieces),
    logger,
    "test",
    false,
    undefined,
    true,
    TOOLS,
  );
  const textChunks: string[] = [];
  const calls: Array<{ name: string; arguments: string }> = [];
  let finishReason: string | undefined;
  for (const line of (await out.text()).split("\n")) {
    if (!line.startsWith("data: ") || line === "data: [DONE]") {
      continue;
    }
    const choice = (JSON.parse(line.slice(6)) as ParsedChunk).choices?.[0];
    if (choice?.delta?.content) {
      textChunks.push(choice.delta.content);
    }
    for (const call of choice?.delta?.tool_calls ?? []) {
      calls.push(call.function);
    }
    finishReason = choice?.finish_reason ?? finishReason;
  }
  return { text: textChunks.join(""), textChunks, calls, finishReason };
}

/** Split `text` into chunks of `size` characters. */
function chunks(text: string, size: number): string[] {
  const out: string[] = [];
  for (let i = 0; i < text.length; i += size) {
    out.push(text.slice(i, i + size));
  }
  return out;
}

describe("streaming prompt tool calls", () => {
  const prodReply =
    'Here is the ranking.\n\n[Tool calls]\n[{"name": "rename-thread", "arguments": {"title": "Religions by Danger", "description": "Ranking religions by their dangerousness."}}]';

  for (const size of [1, 3, 7, 50, prodReply.length]) {
    it(`hides and runs the prod [Tool calls] block (chunk size ${size})`, async () => {
      const result = await stream(chunks(prodReply, size));
      expect(result.text).toBe("Here is the ranking.\n\n");
      expect(result.calls.map((call) => call.name)).toEqual(["rename-thread"]);
      expect(JSON.parse(result.calls[0].arguments)).toEqual(RENAME.arguments);
      expect(result.finishReason).toBe("tool_calls");
    });
  }

  const formats = [
    'Ok.\n```json\n{"name": "web-search", "arguments": {"query": "x"}}\n```',
    'Ok.<tool_call>{"name": "web-search", "arguments": {"query": "x"}}</tool_call>',
    'Ok.<function=web-search>{"query": "x"}</function>',
    'Ok.\n<execute-tool toolName="web-search" input={"query":"x"}/>',
  ];
  for (const content of formats) {
    it(`splits ${JSON.stringify(content.slice(3, 20))} at every boundary`, async () => {
      for (let cut = 1; cut < content.length; cut++) {
        const result = await stream([content.slice(0, cut), content.slice(cut)]);
        expect(result.text.trimEnd()).toBe("Ok.");
        expect(result.calls).toHaveLength(1);
      }
    });
  }

  it("releases a JSON code block that is not a call", async () => {
    const content =
      'Example:\n```json\n{"name": "Alice", "age": 31}\n```\nThat is all.';
    const result = await stream(chunks(content, 4));
    expect(result.text).toBe(content);
    expect(result.calls).toEqual([]);
    expect(result.finishReason).toBe("stop");
  });

  it("keeps streaming normal text without waiting for the end", async () => {
    const content =
      `The tool calls the API.\nThen it returns.\n${"More text. ".repeat(20)}`;
    const result = await stream(chunks(content, 10));
    expect(result.text).toBe(content);
    // Text is forwarded as it arrives, not as one chunk at the finish.
    expect(result.textChunks.length).toBeGreaterThan(5);
  });

  it("releases a call-shaped block naming an unknown tool", async () => {
    const content = 'Ok.\n[Tool calls]\n[{"name": "not-a-tool", "arguments": {}}]';
    const result = await stream(chunks(content, 5));
    expect(result.text).toBe(content);
    expect(result.calls).toEqual([]);
  });

  it("forwards invalid string arguments for the SDK validation path", async () => {
    const result = await stream([
      'Ok.\n<tool_call>{"name": "web-search", "arguments": "query x"}</tool_call>',
    ]);
    expect(result.calls).toEqual([{ name: "web-search", arguments: "query x" }]);
  });
});

describe("tool instructions", () => {
  it("appends the format reminder to the last user turn only", () => {
    const messages = injectToolInstructions(
      [
        { role: "system", content: "You are helpful." },
        { role: "user", content: "Hi" },
        { role: "assistant", content: "Hello" },
        { role: "user", content: "Rank them" },
      ],
      TOOLS,
    );
    expect(messages[1].content).toBe("Hi");
    expect(messages[3].content).toBe(`Rank them\n\n${TOOL_FORMAT_REMINDER}`);
    expect(String(messages[0].content)).toContain("the only format that runs");
  });
});

describe("streaming cost", () => {
  it("streams a long fenced call in small chunks quickly", async () => {
    const call = JSON.stringify({
      name: "web-search",
      arguments: { query: "x".repeat(60_000) },
    });
    const started = performance.now();
    const result = await stream(chunks(`Ok.\n\`\`\`json\n${call}\n\`\`\``, 4));
    expect(result.calls).toHaveLength(1);
    expect(result.text).toBe("Ok.\n");
    expect(performance.now() - started).toBeLessThan(5_000);
  });
});

describe("echoed stored call rows (prod 2026-11-30, thread 117f0875)", () => {
  const ROW =
    '{\n  "toolName": "execute-tool",\n  "request": {\n    "toolName": "rename-thread",\n    "input": {"title": "Street Photography", "description": "Views"},\n    "callbackMode": "endLoop"\n  },\n  "response": {"result": {"updatedTitle": "Street Photography"}}\n}';

  it("drops a call row with a response from the visible text", () => {
    const { textContent, toolCalls } = parse(
      `Done.\n\n${ROW}\n\nNothing more.`,
    );
    expect(toolCalls).toBeNull();
    expect(textContent).toBe("Done.\n\nNothing more.");
  });

  it("holds an unfinished call row while streaming", () => {
    expect(stripEchoedToolResults(ROW.slice(0, 60), 0, false).holdFrom).toBe(0);
    expect(stripEchoedToolResults(ROW.slice(0, 60), 0, true).content).toBe(
      ROW.slice(0, 60),
    );
  });

  it("keeps an ordinary JSON answer", () => {
    const answer = '{"toolName": "hammer", "request": "none"}';
    expect(stripEchoedToolResults(answer, 0, true).content).toBe(answer);
  });

  it("runs a request without a response as the nested call", () => {
    const { toolCalls } = parse(
      '{"toolName": "execute-tool", "request": {"toolName": "rename-thread", "input": {"title": "T"}, "callbackMode": "endLoop"}}',
    );
    expect(toolCalls).toEqual([
      {
        name: "execute-tool",
        arguments: {
          toolName: "rename-thread",
          input: { title: "T" },
          callbackMode: "endLoop",
        },
      },
    ]);
  });

  it("parses adjacent tool-call objects missing a comma inside an array without altering string braces", () => {
    // Prod 2026-12-06 (PPEtYA8hwlBI2HmC / KrP-SsRXl0byUoWO): UncensoredLM
    // closed a <tool_calls> array containing two tool-call objects separated
    // only by whitespace, failing JSON.parse at `{` with Expected ','.
    const { toolCalls, textContent } = parse(
      `<tool_calls>[{"name": "web-search", "arguments": {"query": "alpha } { beta"}}\n{"name": "fetch-url", "arguments": {"url": "https://example.test/doc"}}]</tool_calls>`,
    );
    expect(textContent).toBe("");
    expect(toolCalls).toEqual([
      {
        name: "web-search",
        arguments: { query: "alpha } { beta" },
      },
      {
        name: "fetch-url",
        arguments: { url: "https://example.test/doc" },
      },
    ]);
  });

  it("rejects adjacent non-tool objects inside an array", () => {
    const raw = '<tool_calls>[{"foo": 1} {"bar": 2}]</tool_calls>';
    const { toolCalls } = parse(raw);
    expect(toolCalls).toBeNull();
  });

  it("parses a closed block missing its opening array bracket", async () => {
    // Prod 2026-12-06 (xQHjjAWZPOknaEUJ / Tx3XQ4qZHXZMoHYL): UncensoredLM
    // emitted `{"name":...,"arguments":{...}}]` inside `<tool_calls>` with
    // startsWithArray=false, endsWithArray=true, openContainers=0,
    // unmatchedClosingDelimiters=1.
    const single =
      'Listo.<tool_calls>{"name": "rename-thread", "arguments": {"title": "Titulo", "description": "Resumen corto."}}]</tool_calls>';
    const parsedSingle = parse(single);
    expect(parsedSingle.textContent).toBe("Listo.");
    expect(parsedSingle.toolCalls).toEqual([
      {
        name: "rename-thread",
        arguments: { title: "Titulo", description: "Resumen corto." },
      },
    ]);

    const multi =
      '<tool_calls>{"name": "web-search", "arguments": {"query": "uno"}}, {"name": "rename-thread", "arguments": {"title": "Dos", "description": "Tres"}}]</tool_calls>';
    expect(parse(multi).toolCalls).toEqual([
      { name: "web-search", arguments: { query: "uno" } },
      { name: "rename-thread", arguments: { title: "Dos", description: "Tres" } },
    ]);

    const withLeadingPrefix =
      '<tool_calls>({"name": "rename-thread", "arguments": {"title": "Titulo", "description": "Resumen corto."}}]</tool_calls>';
    expect(parse(withLeadingPrefix).toolCalls).toEqual([
      {
        name: "rename-thread",
        arguments: { title: "Titulo", description: "Resumen corto." },
      },
    ]);

    const missingOpeningWrapper =
      '<tool_calls>"name": "rename-thread", "arguments": {"title": "Titulo", "description": "Resumen corto."}]</tool_calls>';
    expect(parse(missingOpeningWrapper).toolCalls).toEqual([
      {
        name: "rename-thread",
        arguments: { title: "Titulo", description: "Resumen corto." },
      },
    ]);

    const withRawNewline =
      '<tool_calls>{"name": "rename-thread", "arguments": {"title": "Line1\nLine2", "description": "Desc"}}]</tool_calls>';
    expect(parse(withRawNewline).toolCalls).toEqual([
      {
        name: "rename-thread",
        arguments: { title: "Line1\nLine2", description: "Desc" },
      },
    ]);

    const streamed = await stream([single]);
    expect(streamed.text).toBe("Listo.");
    expect(streamed.calls).toEqual([
      {
        name: "rename-thread",
        arguments: JSON.stringify({
          title: "Titulo",
          description: "Resumen corto.",
        }),
      },
    ]);
    expect(streamed.finishReason).toBe("tool_calls");
  });
});
