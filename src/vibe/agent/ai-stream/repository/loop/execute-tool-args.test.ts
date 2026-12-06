import { describe, expect, it } from "bun:test";

import {
  describeExecuteToolInputEncoding,
  describeExecuteToolValidationStage,
  describeNestedExecuteToolArgs,
  describeToolArgShape,
  normalizeExecuteToolArgs,
} from "./execute-tool-args";

describe("describeExecuteToolInputEncoding", () => {
  it("distinguishes invalid JSON, plain text, and code fences", () => {
    expect(describeExecuteToolInputEncoding('{"title":')).toBe(
      "malformed-json",
    );
    expect(describeExecuteToolInputEncoding("a title")).toBe("plain-text");
    expect(describeExecuteToolInputEncoding("  ```json\n{}\n```")).toBe(
      "code-fence",
    );
    expect(describeExecuteToolInputEncoding('{"title":"a title"}')).toBe(
      "json-object",
    );
    expect(describeExecuteToolInputEncoding('["a title"]')).toBe(
      "json-non-object",
    );
    expect(describeExecuteToolInputEncoding("  ")).toBe("empty-string");
    expect(
      describeExecuteToolInputEncoding({ title: "a title" }),
    ).toBeUndefined();
  });
});

describe("describeToolArgShape", () => {
  it("distinguishes missing, empty and malformed model arguments", () => {
    expect(describeToolArgShape(undefined)).toBe("missing");
    expect(describeToolArgShape(null)).toBe("null");
    expect(describeToolArgShape({})).toBe("empty-record");
    expect(describeToolArgShape({ input: "private text" })).toBe("record");
    expect(describeToolArgShape('{"input":{}}')).toBe("string");
    expect(describeToolArgShape([])).toBe("array");
  });
});

describe("normalizeExecuteToolArgs", () => {
  it("uses the supplied Describe Image query as context without changing it", () => {
    const fileUrl = "https://example.test/fixture.png";
    const query = "  Read the sign exactly.\nKeep the line breaks.";
    const args = { toolName: "describe_image", input: { fileUrl, query } };

    expect(normalizeExecuteToolArgs(args)).toEqual({
      toolName: "describe_image",
      input: { fileUrl, context: query },
    });
    expect(args.input.query).toBe(query);
  });

  it("leaves ambiguous Describe Image arguments and other targets for validation", () => {
    const fileUrl = "https://example.test/fixture.png";
    const query = "Read the sign";
    const calls = [
      {
        toolName: "describe_image",
        input: { fileUrl, query, context: "Focus on the sky" },
      },
      { toolName: "describe_image", input: { fileUrl, query, format: "json" } },
      {
        toolName: "describe_image",
        input: { fileUrl, query: ["Read the sign"] },
      },
      {
        toolName: "describe_image",
        instanceId: "peer",
        input: { fileUrl, query },
      },
      { toolName: "web-search", input: { fileUrl, query } },
    ];

    for (const call of calls) {
      expect(normalizeExecuteToolArgs(call)).toEqual(call);
    }
  });

  it("decodes a single structured string inside MiniMax's nested input array", () => {
    expect(
      normalizeExecuteToolArgs({
        input: { toolName: "cortex-read", input: ['{"path":"/a.md"}'] },
      }),
    ).toEqual({ toolName: "cortex-read", input: { path: "/a.md" } });
    expect(
      normalizeExecuteToolArgs({
        input: { toolName: "cortex-read", input: ["plain text"] },
      }),
    ).toEqual({ toolName: "cortex-read", input: ["plain text"] });
  });

  it("moves GLM's sibling target field into nested AI run arguments", () => {
    expect(
      normalizeExecuteToolArgs({
        input: {
          toolName: "ai-run",
          skill: "assistant",
          input: { prompt: "Check the file" },
        },
      }),
    ).toEqual({
      toolName: "ai-run",
      input: { skill: "assistant", prompt: "Check the file" },
    });
    const conflicting = {
      input: {
        toolName: "ai-run",
        skill: "assistant",
        input: { skill: "other" },
      },
    };
    expect(normalizeExecuteToolArgs(conflicting)).toEqual(conflicting);
  });
  it("unwraps a call nested one level too deep", () => {
    expect(
      normalizeExecuteToolArgs({
        callbackMode: "wait",
        input: { toolName: "cortex-write", input: { path: "/a.md" } },
      }),
    ).toEqual({
      callbackMode: "wait",
      toolName: "cortex-write",
      input: { path: "/a.md" },
    });
  });

  it("retains an invented callbackMode for validation", () => {
    expect(
      normalizeExecuteToolArgs({
        callbackMode: "omit",
        toolName: "cortex-read",
        input: { path: "/a.md" },
      }),
    ).toEqual({
      callbackMode: "omit",
      toolName: "cortex-read",
      input: { path: "/a.md" },
    });
  });

  it("unwraps a redundant local dispatcher and retains the nested endLoop intent", () => {
    const inner = {
      toolName: "rename-thread",
      input: { title: "Plans" },
      callbackMode: "endLoop",
    };
    const raw = { toolName: "execute-tool", input: inner };
    expect(normalizeExecuteToolArgs(raw)).toEqual(inner);
    expect(raw.input).toBe(inner);
    expect(normalizeExecuteToolArgs({ ...raw, instanceId: "other" })).toEqual({
      ...raw,
      instanceId: "other",
    });
  });

  it("keeps a real callbackMode sent in the wrong case", () => {
    expect(
      normalizeExecuteToolArgs({
        callbackMode: "Detach",
        toolName: "cortex-read",
        input: { path: "/a.md" },
      }),
    ).toEqual({
      callbackMode: "detach",
      toolName: "cortex-read",
      input: { path: "/a.md" },
    });
  });

  it("leaves valid and unrecoverable args unchanged", () => {
    const valid = {
      toolName: "rename-thread",
      input: { title: "t" },
      callbackMode: "endLoop",
    };
    expect(normalizeExecuteToolArgs(valid)).toEqual(valid);
    const noToolName = { callbackMode: "wait", input: { path: "/a.md" } };
    expect(normalizeExecuteToolArgs(noToolName)).toEqual(noToolName);
  });

  it("parses an input sent as a JSON string", () => {
    expect(
      normalizeExecuteToolArgs({
        toolName: "rename-thread",
        input: '{"title":"Image Generation Inquiry"}',
      }),
    ).toEqual({
      toolName: "rename-thread",
      input: { title: "Image Generation Inquiry" },
    });
  });

  it("leaves an unparseable input string for the validation error", () => {
    const args = {
      toolName: "rename-thread",
      input: '{"description":<arg_value>broken',
    };
    expect(normalizeExecuteToolArgs(args)).toEqual(args);
  });

  it("parses a standalone JSON code block as wrapper input", () => {
    expect(
      normalizeExecuteToolArgs({
        toolName: "rename-thread",
        input: '```json\n{"title":"Example"}\n```',
      }),
    ).toEqual({
      toolName: "rename-thread",
      input: { title: "Example" },
    });
  });

  it("unwraps a nested call whose inner input is a JSON string", () => {
    expect(
      normalizeExecuteToolArgs({
        input: {
          input: '{"title":"POV Game","description":"Two endings"}',
          toolName: "rename-thread",
        },
      }),
    ).toEqual({
      toolName: "rename-thread",
      input: { title: "POV Game", description: "Two endings" },
    });
  });

  it("retains direct target fields in a nested envelope without an input field", () => {
    expect(
      normalizeExecuteToolArgs({
        input: {
          toolName: "rename-thread",
          threadId: "sample-thread",
          title: "Sample title",
          instanceId: "sample-instance",
          callbackMode: "detach",
        },
      }),
    ).toEqual({
      toolName: "rename-thread",
      input: { threadId: "sample-thread", title: "Sample title" },
      instanceId: "sample-instance",
      callbackMode: "detach",
    });
  });

  it("repairs an encoded input object that was closed too early or sent twice", () => {
    expect(
      normalizeExecuteToolArgs({
        toolName: "cortex-write",
        input: '{"path":"/a.md"}, "content":"hi"}',
      }),
    ).toEqual({
      toolName: "cortex-write",
      input: { path: "/a.md", content: "hi" },
    });
    expect(
      normalizeExecuteToolArgs({
        toolName: "cortex-read",
        input: '{"path":"/a.md"}{"path":"/a.md"}',
      }),
    ).toEqual({ toolName: "cortex-read", input: { path: "/a.md" } });
    expect(
      normalizeExecuteToolArgs({ toolName: "cortex-read", input: '{"path":' }),
    ).toEqual({ toolName: "cortex-read", input: '{"path":' });
  });

  it("keeps malformed explicit inner input available for validation", () => {
    expect(
      normalizeExecuteToolArgs({
        input: { toolName: "rename-thread", input: "truncated JSON" },
      }),
    ).toEqual({ toolName: "rename-thread", input: "truncated JSON" });
  });

  it("reports the nested envelope's shapes without leaking field values", () => {
    expect(
      describeNestedExecuteToolArgs({ input: [], threadId: "sample-thread" }),
    ).toEqual({
      nestedExecuteToolTargetShape: "missing",
      nestedExecuteToolInputShape: "array",
      nestedExecuteToolSiblingFields: true,
    });
  });

  it("strips a redundant toolName inside input when it matches the outer toolName", () => {
    expect(
      normalizeExecuteToolArgs({
        toolName: "cortex-list",
        input: { path: "/notes", toolName: "cortex-list" },
      }),
    ).toEqual({
      toolName: "cortex-list",
      input: { path: "/notes" },
    });
  });

  it("unwraps repeated envelopes for local targets without an input field", () => {
    for (const args of [
      {
        toolName: "rename-thread",
        input: { title: "Weekend plans", description: "Trip ideas" },
      },
      {
        toolName: "describe_image",
        input: {
          fileUrl: "/uploads/images/356d6cec-ff16-4f61-8bb9-13c07de5af41/sample.png.md",
          context: "Describe the fixture image",
        },
      },
      {
        toolName: "cortex-write",
        input: { path: "/documents/note.md", content: "Example" },
        callbackMode: "wait",
      },
      {
        toolName: "tool-help",
        input: { toolName: "cortex-read" },
        callbackMode: "wait",
      },
    ]) {
      expect(
        normalizeExecuteToolArgs({
          ...args,
          input: { toolName: args.toolName, input: args.input },
        }),
      ).toEqual(args);
    }
  });

  it("keeps dispatch controls on repeated envelopes for validation", () => {
    const input = { path: "/documents/note.md", content: "Example" };
    expect(
      normalizeExecuteToolArgs({
        toolName: "cortex-write",
        input: { toolName: "cortex-write", input, callbackMode: "detach" },
      }),
    ).toEqual({
      toolName: "cortex-write",
      input: { input, callbackMode: "detach" },
    });
    expect(
      normalizeExecuteToolArgs({
        toolName: "cortex-write",
        input: { toolName: "cortex-write", input },
        instanceId: "remote",
      }),
    ).toEqual({
      toolName: "cortex-write",
      input: { input },
      instanceId: "remote",
    });
  });

  it("unwraps a repeated local rename alongside a compatible nested endLoop", () => {
    const toolName = "rename-thread";
    const input = { title: "Weekend plans", description: "Trip ideas" };
    const wrapped = {
      toolName,
      input: { toolName, input, callbackMode: "endLoop" },
    };
    const normalized = { toolName, input, callbackMode: "endLoop" };

    expect(normalizeExecuteToolArgs(wrapped)).toEqual(normalized);
    expect(
      normalizeExecuteToolArgs({ ...wrapped, callbackMode: "endLoop" }),
    ).toEqual(normalized);
    expect(
      normalizeExecuteToolArgs({ ...wrapped, callbackMode: "wait" }),
    ).toEqual({
      toolName,
      input: { input, callbackMode: "endLoop" },
      callbackMode: "wait",
    });
  });

  it("requires a local rename target and a compatible mode to lift a split title", () => {
    const input = {
      input: { toolName: "rename-thread", title: "Weekend plans" },
      description: "Trip ideas",
      callbackMode: "endLoop",
    };
    const call = { toolName: "rename-thread", input };
    expect(normalizeExecuteToolArgs(call)).toEqual({
      toolName: "rename-thread",
      input: { title: "Weekend plans", description: "Trip ideas" },
      callbackMode: "endLoop",
    });

    for (const invalid of [
      { ...call, instanceId: "remote" },
      { ...call, callbackMode: "wait" },
      { ...call, input: { ...input, title: "Conflicting title" } },
      { ...call, input: { ...input, input: { ...input.input, toolName: "cortex-write" } } },
    ]) {
      const result = normalizeExecuteToolArgs(invalid);
      expect(result.input).toMatchObject({ input: invalid.input.input });
    }
  });

  it("restores a rename envelope whose target and title sit below the description", () => {
    // glm-5.3 on OpenUncensored, prod 2026-12-06 16:47.
    const split = {
      input: {
        input: { title: "Weekend plans", toolName: "rename-thread" },
        description: "Trip ideas",
      },
    };
    expect(normalizeExecuteToolArgs(split)).toEqual({
      toolName: "rename-thread",
      input: { title: "Weekend plans", description: "Trip ideas" },
    });
    expect(normalizeExecuteToolArgs({ ...split, callbackMode: "endLoop" })).toEqual({
      callbackMode: "endLoop",
      toolName: "rename-thread",
      input: { title: "Weekend plans", description: "Trip ideas" },
    });
    for (const ambiguous of [
      { ...split, callbackMode: "wait" },
      { ...split, instanceId: "thea" },
      { input: { ...split.input, extra: "x" } },
      { input: { ...split.input, input: { ...split.input.input, toolName: "cortex-write" } } },
      { input: { ...split.input, input: { toolName: "rename-thread" } } },
    ]) {
      expect(normalizeExecuteToolArgs(ambiguous)["toolName"]).not.toBe("rename-thread");
    }
  });

  it("leaves conflicting toolName inside input for validation", () => {
    const conflicting = {
      toolName: "cortex-list",
      input: { toolName: "other-tool" },
    };
    expect(normalizeExecuteToolArgs(conflicting)).toEqual(conflicting);
  });
});

describe("normalizeExecuteToolArgs: XML-host residue (prod 2026-11-30)", () => {
  it("decodes tag residue left where the input object was expected", () => {
    expect(
      normalizeExecuteToolArgs({
        toolName: "cortex-list",
        input: "toolName>cortex-list",
        callbackMode: "wait",
      }),
    ).toEqual({ toolName: "cortex-list", input: {}, callbackMode: "wait" });
    expect(
      normalizeExecuteToolArgs({
        toolName: "cortex-read",
        input: "<path>/uploads/a.md</path><maxLines>20</maxLines>",
      }),
    ).toEqual({
      toolName: "cortex-read",
      input: { path: "/uploads/a.md", maxLines: "20" },
    });
  });

  it("turns a backwards tool-help lookup into the lookup it names", () => {
    const expected = {
      toolName: "tool-help",
      input: { toolName: "generate_image" },
    };
    expect(
      normalizeExecuteToolArgs({
        toolName: "generate_image",
        input: "toolName>tool-help",
      }),
    ).toEqual(expected);
    expect(
      normalizeExecuteToolArgs({
        toolName: "generate_image",
        input: { toolName: "tool-help" },
      }),
    ).toEqual(expected);
    expect(normalizeExecuteToolArgs({ input: "toolName>tool-help" })).toEqual({
      toolName: "tool-help",
      input: {},
    });
  });

  it("moves target fields sent beside the envelope into input", () => {
    expect(
      normalizeExecuteToolArgs({
        toolName: "cortex-read",
        path: "/uploads/a.md",
        input: { maxLines: 20 },
        callbackMode: "wait",
      }),
    ).toEqual({
      toolName: "cortex-read",
      input: { maxLines: 20, path: "/uploads/a.md" },
      callbackMode: "wait",
    });
    const conflict = {
      toolName: "cortex-read",
      path: "/a.md",
      input: { path: "/b.md" },
    };
    expect(normalizeExecuteToolArgs(conflict)).toEqual(conflict);
  });

  it("keeps ambiguous tag text for the validation error", () => {
    for (const input of [
      "tool-help>toolName>generate_image",
      "a>b>c",
      "plain words",
      "x > y",
    ]) {
      const args = { toolName: "generate_image", input };
      expect(normalizeExecuteToolArgs(args)).toEqual(args);
    }
  });
});

describe("describeExecuteToolValidationStage", () => {
  it("locates invalid wrapper fields after normalization", () => {
    expect(
      describeExecuteToolValidationStage({ input: { prompt: "sample" } }),
    ).toBe("wrapper-target");
    expect(
      describeExecuteToolValidationStage({ toolName: "sample", input: [] }),
    ).toBe("wrapper-input");
    expect(
      describeExecuteToolValidationStage(
        normalizeExecuteToolArgs({
          input: { toolName: "sample", input: {} },
        }),
      ),
    ).toBe("wrapper-target-and-input-valid");
  });
});
