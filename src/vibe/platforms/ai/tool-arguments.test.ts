import { asSchema } from "ai";
import { describe, expect, it, spyOn } from "bun:test";
import {
  DefaultFolderId,
  rootlessToolExecutionContext,
} from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import type {
  JwtPayloadType,
  JwtPrivatePayloadType,
  JWTPublicPayloadType,
} from "next-vibe/identity/auth/types";
import { UserPermissionRole, UserRole } from "next-vibe/identity/roles/enum";
import { createEndpointLogger } from "next-vibe/logger/server";
import { z } from "zod";

import * as endpoints from "@/generated/endpoints/endpoint";

import { normalizeExecuteToolArgs } from "../../agent/ai-stream/repository/loop/execute-tool-args";
import { THREAD_RENAME_ALIAS } from "../../agent/chat/threads/rename/constants";
import { FETCH_URL_ALIAS } from "../../agent/fetch-url-content/constants";
import { AGENT_VIEW_IMAGE_ALIAS } from "../../agent/view-image/constants";
import { WEB_SEARCH_ALIAS } from "../../agent/web-search/constants";
import { CallbackModeDB } from "../../execute-tool/constants";
import * as inferenceState from "../../remote-connection/inference-state";
import {
  EXECUTE_TOOL_ENVELOPE_HINT,
  rawToolArgumentSchema,
  safeToolIssues,
  toolArgsForLog,
  toolFieldEvidence,
  toolSchemaSummary,
  unknownToolFields,
} from "./tool-arguments";
import { toolInputToJsonSchema } from "./tool-json-schema";
import { loadTools, modelTargetIssues } from "./tools-loader";

const dispatch = z.object({
  toolName: z.string(),
  input: z.record(z.string(), z.json()).default({}),
  callbackMode: z.enum(CallbackModeDB).default("wait"),
});
const argumentsSchema = rawToolArgumentSchema(
  toolInputToJsonSchema(dispatch),
  dispatch,
  normalizeExecuteToolArgs,
);
const rename = z.object({
  title: z.string(),
  description: z.string().optional(),
});

describe("model tool arguments", () => {
  it("keeps the exception and tool alias when a definition fails to load", async () => {
    const logger = createEndpointLogger(false, defaultLocale);
    const error = new TypeError("Invalid tool definition");
    const readInferenceState = spyOn(
      inferenceState,
      "getInstanceInferenceState",
    ).mockResolvedValue({ hasSystem: false, forceSystem: false });
    const readEndpoint = spyOn(endpoints, "getEndpoint").mockRejectedValueOnce(
      error,
    );
    const logError = spyOn(logger, "error").mockImplementation(() => undefined);
    try {
      const result = await loadTools({
        requestedTools: ["rename-thread"],
        locale: defaultLocale,
        logger,
        systemPrompt: "offline fixture",
        toolExecutionContext: rootlessToolExecutionContext(),
        user: {
          isPublic: true,
          leadId: crypto.randomUUID(),
          roles: [UserPermissionRole.PUBLIC],
        },
      });
      expect(result.tools).toBeUndefined();
      expect(logError).toHaveBeenCalledWith("Failed to load tools", error, {
        stage: "local-endpoint-discovery",
        toolAlias: "rename-thread",
      });
    } finally {
      readInferenceState.mockRestore();
      readEndpoint.mockRestore();
      logError.mockRestore();
    }
  });

  it("guides the model to public fetch targets and stored image references", async () => {
    const user = {
      isPublic: true,
      leadId: crypto.randomUUID(),
      roles: [UserPermissionRole.PUBLIC],
    } satisfies JwtPayloadType;
    for (const url of ["https://localhost./private", "http://192.168.10.1/"]) {
      expect(await modelTargetIssues(FETCH_URL_ALIAS, { url }, user)).toEqual([
        expect.stringContaining("Use a public HTTP or HTTPS page URL"),
      ]);
    }
    const url = "https://example.test/screen.png";
    expect(await modelTargetIssues(FETCH_URL_ALIAS, { url }, user)).toEqual([]);
    expect(
      await modelTargetIssues(AGENT_VIEW_IMAGE_ALIAS, { url }, user),
    ).toEqual([
      expect.stringContaining("Copy the image URL from a previous tool result"),
    ]);
    const stored =
      "/api/en-GLOBAL/vibe/agent/chat/threads/files/thread-123/screenshot.png";
    expect(
      await modelTargetIssues(AGENT_VIEW_IMAGE_ALIAS, { url: stored }, user),
    ).toEqual([]);
  });
  it("tells a guest to omit a callback mode the tool schema never offered", () => {
    const guestDispatch = dispatch.omit({ callbackMode: true });
    const guestArguments = rawToolArgumentSchema(
      toolInputToJsonSchema(guestDispatch),
      guestDispatch,
      normalizeExecuteToolArgs,
    );
    const renameCall = {
      toolName: "rename-thread",
      input: { title: "Plans", description: "A weekend itinerary" },
    };
    const rootCallback = guestArguments.safeParse({
      ...renameCall,
      callbackMode: "endLoop",
    });
    const nestedCallback = guestArguments.safeParse({
      ...renameCall,
      input: { ...renameCall.input, callbackMode: "endLoop" },
    });

    expect(rootCallback.error?.message).toContain("Omit callbackMode");
    expect(rootCallback.error?.message).not.toContain("Set callbackMode");
    expect(nestedCallback.error?.message).toContain("Omit callbackMode");
    expect(guestArguments.safeParse(renameCall).success).toBe(true);
  });

  it("names required target inputs before dispatching a discovered tool", async () => {
    const signed: JwtPrivatePayloadType = {
      isPublic: false,
      id: crypto.randomUUID(),
      leadId: crypto.randomUUID(),
      roles: [UserPermissionRole.CUSTOMER],
    };

    expect(
      await modelTargetIssues("cortex-write", { content: "" }, signed),
    ).toEqual(["input.path: required"]);
    expect(
      await modelTargetIssues(
        "cortex-edit",
        { find: "old", replace: "new" },
        signed,
      ),
    ).toEqual(["input.path: required"]);
    expect(await modelTargetIssues(FETCH_URL_ALIAS, {}, signed)).toEqual([
      "input.url: required",
    ]);
    expect(await modelTargetIssues(WEB_SEARCH_ALIAS, {}, signed)).toEqual([
      "input.query: required",
    ]);
    expect(await modelTargetIssues(THREAD_RENAME_ALIAS, {}, signed)).toEqual([
      "input.title: required",
    ]);
    expect(
      await modelTargetIssues(
        WEB_SEARCH_ALIAS,
        { query: "train schedules" },
        signed,
      ),
    ).toEqual([]);
    expect(
      await modelTargetIssues(
        "cortex-write",
        { path: "documents/notes.md", content: "" },
        signed,
      ),
    ).toEqual([]);
  });

  it("accepts a model-chosen video duration instead of rejecting the call", async () => {
    const signed: JwtPrivatePayloadType = {
      isPublic: false,
      id: crypto.randomUUID(),
      leadId: crypto.randomUUID(),
      roles: [UserPermissionRole.CUSTOMER],
    };
    expect(
      await modelTargetIssues(
        "generate_video",
        { prompt: "A goldfinch takes off from a garden fence.", duration: 5 },
        signed,
      ),
    ).toEqual([]);
  });

  it("shows which fields belong in a nullable array of tool controls", () => {
    const schema = z.object({
      availableTools: z
        .array(
          z.object({
            toolId: z.string(),
            requiresConfirmation: z.boolean().default(false),
          }),
        )
        .nullish(),
    });

    expect(toolSchemaSummary(toolInputToJsonSchema(schema))).toBe(
      "{ availableTools?: Array<{ toolId: string, requiresConfirmation?: boolean }>|null }",
    );
    expect(
      schema.safeParse({ availableTools: ["web-search"] }).success,
    ).toBe(false);
    expect(
      schema.safeParse({ availableTools: [{ toolId: "web-search" }] }).success,
    ).toBe(true);
  });

  it("reports missing and supplied schema fields without including values or unknown keys", () => {
    const schema = toolInputToJsonSchema(
      z.object({
        path: z.string(),
        description: z.string(),
        frameReferences: z.array(z.string()).optional(),
        title: z.string().optional(),
      }),
    );
    expect(
      toolFieldEvidence(schema, {
        description: null,
        frameReferences: ["https://example.test/private"],
        title: " ",
        "private field name": 23456,
      }),
    ).toEqual({
      inputShape: "object",
      missingRequiredFields: ["path"],
      suppliedFields: {
        description: "null",
        frameReferences: "array",
        title: "blank-string",
      },
      unrecognizedFieldCount: 1,
    });
  });

  it("shows numeric limits before the model submits an argument", () => {
    const schema = z.object({ maxResults: z.number().min(1).max(10).optional() });

    expect(toolSchemaSummary(toolInputToJsonSchema(schema))).toBe(
      "{ maxResults?: number (>= 1, <= 10) }",
    );
  });

  it("shows how to remove a duplicate dispatch input envelope", () => {
    const schema = toolInputToJsonSchema(rename);
    expect(
      unknownToolFields(schema, { input: { title: "Plans" } }, "input"),
    ).toEqual([
      "Unknown key 'input' in input. Expected { title: string, description?: string }. Put the target fields directly inside the first input object",
    ]);
    expect(unknownToolFields(schema, { title: "Plans" }, "input")).toEqual([]);
  });

  it("advertises the dispatch envelope and available callback modes", async () => {
    const guest: JWTPublicPayloadType = {
      isPublic: true,
      leadId: crypto.randomUUID(),
      roles: [UserPermissionRole.PUBLIC],
    };
    const account: JwtPrivatePayloadType = {
      isPublic: false,
      id: crypto.randomUUID(),
      leadId: crypto.randomUUID(),
      roles: [UserRole.CUSTOMER],
    };
    const toolExecutionContext = rootlessToolExecutionContext();
    toolExecutionContext.rootFolderId = DefaultFolderId.INCOGNITO;
    const options = {
      requestedTools: [
        "rename-thread",
        "ai-run",
        "cortex-write",
        "cortex-edit",
        "cortex-read",
        "generate_video",
      ],
      locale: defaultLocale,
      logger: createEndpointLogger(false, defaultLocale),
      systemPrompt: "offline fixture",
      toolExecutionContext,
    };
    const readInferenceState = spyOn(
      inferenceState,
      "getInstanceInferenceState",
    ).mockResolvedValue({ hasSystem: false, forceSystem: false });
    const [guestTools, accountTools] = await Promise.all([
      loadTools({ ...options, user: guest }),
      loadTools({ ...options, user: account }),
    ]).finally(() => readInferenceState.mockRestore());

    expect(guestTools.systemPrompt).toContain("Omit callbackMode.");
    expect(guestTools.systemPrompt).not.toContain("callbackMode?");
    expect(guestTools.systemPrompt).toContain(EXECUTE_TOOL_ENVELOPE_HINT);
    expect(guestTools.tools?.["execute-tool"]?.description).toContain(
      EXECUTE_TOOL_ENVELOPE_HINT,
    );
    for (const loaded of [guestTools, accountTools]) {
      const dispatchTool = loaded.tools?.["execute-tool"];
      expect(dispatchTool).toBeDefined();
      if (dispatchTool) {
        const schema = asSchema(dispatchTool.inputSchema);
        const jsonSchema = await schema.jsonSchema;
        expect(jsonSchema.required).toEqual(
          expect.arrayContaining(["toolName", "input"]),
        );
        const malformedRun = await schema.validate?.({
          toolName: "ai-run",
          input: { prompt: "Offline fixture", skill: "Example skill title" },
        });
        expect(malformedRun).toMatchObject({ success: false });
        if (malformedRun && !malformedRun.success) {
          expect(malformedRun.error.message).toContain(
            "Use the exact skill ID returned by skills",
          );
        }
      }
    }
    expect(accountTools.systemPrompt).toContain("Set it alongside toolName");
    expect(accountTools.systemPrompt).toContain(
      "Use the exact skill ID returned by skills",
    );
    expect(accountTools.systemPrompt).toContain(
      "availableTools?: Array<{ toolId: string, requiresConfirmation?: boolean }>",
    );
    expect(accountTools.systemPrompt).toContain(
      '{"toolName":"cortex-write","input":{"path":"/documents/notes/plan.md","content":"# Plan\\n\\nDraft the outline."}}',
    );
    expect(accountTools.systemPrompt).toContain(
      "Use hyphens in file and folder names in place of underscores or percent signs.",
    );
    expect(accountTools.systemPrompt).toContain(
      '{"toolName":"cortex-read","input":{"path":"/documents/notes/plan.md"}}',
    );
    expect(guestTools.systemPrompt).not.toContain('{"toolName":"cortex-write"');
    expect(accountTools.systemPrompt).toContain(
      '{"toolName":"cortex-edit","input":{"path":"/documents/notes/plan.md","find":"Draft","replace":"Final"}}',
    );
    expect(accountTools.systemPrompt).toContain("Omit startLine.");
    expect(guestTools.systemPrompt).toContain(
      "Rename the current thread. Omit threadId.",
    );
    expect(accountTools.systemPrompt).toContain(
      '{"toolName":"generate_video","input":{"prompt":"A goldfinch takes off from a garden fence."}}',
    );
    expect(accountTools.systemPrompt).toContain(
      "it snaps to the nearest length the model supports. Omit aspectRatio and resolution.",
    );
    expect(accountTools.systemPrompt).toContain("endLoop (stop the turn");
    expect(accountTools.systemPrompt).not.toContain("detach (");
    expect(accountTools.systemPrompt).not.toContain("wakeUp (");
  });

  it("keeps omitted defaults and recognized spelling variants exactly as sent", () => {
    expect(argumentsSchema.parse({ toolName: "rename-thread" })).toEqual({
      toolName: "rename-thread",
    });
    const raw = {
      toolName: "rename-thread",
      input: { title: "Plans" },
      callbackMode: "end_loop",
    };
    expect(argumentsSchema.parse(raw)).toEqual(raw);
    expect(normalizeExecuteToolArgs(raw).callbackMode).toBe("endLoop");
    expect(raw.callbackMode).toBe("end_loop");
  });

  it("tells the model how to correct plain text in the dispatch input", () => {
    const plainText = { toolName: "rename-thread", input: "Weekend itinerary" };
    const result = argumentsSchema.safeParse(plainText);
    expect(result.error?.message).toContain("Use a JSON object for input.");
    expect(result.error?.message).toContain(
      "named field from the target tool schema",
    );
    expect(
      argumentsSchema.safeParse({
        ...plainText,
        input: '{"title":"Weekend itinerary"}',
      }).success,
    ).toBe(true);
  });

  it("shows both complete Cortex edit strategies in the tool catalog", async () => {
    const user: JwtPrivatePayloadType = {
      isPublic: false,
      id: crypto.randomUUID(),
      leadId: crypto.randomUUID(),
      roles: [UserRole.CUSTOMER],
    };
    const readInferenceState = spyOn(
      inferenceState,
      "getInstanceInferenceState",
    ).mockResolvedValue({ hasSystem: false, forceSystem: false });
    const result = await loadTools({
      requestedTools: ["cortex-edit"],
      locale: defaultLocale,
      logger: createEndpointLogger(false, defaultLocale),
      systemPrompt: "offline fixture",
      toolExecutionContext: rootlessToolExecutionContext(),
      user,
    }).finally(() => readInferenceState.mockRestore());

    expect(result.systemPrompt).toContain(
      "Always provide path. To replace matching text, use find and replace together. " +
        "To replace a range of lines, use startLine, endLine, and newContent together.",
    );
  });

  it("requires a skill or favorite in a model's nested ai-run call", async () => {
    const user: JwtPrivatePayloadType = {
      isPublic: false,
      id: crypto.randomUUID(),
      leadId: crypto.randomUUID(),
      roles: [UserRole.CUSTOMER],
    };
    const readInferenceState = spyOn(
      inferenceState,
      "getInstanceInferenceState",
    ).mockResolvedValue({ hasSystem: false, forceSystem: false });
    const result = await loadTools({
      requestedTools: ["ai-run"],
      locale: defaultLocale,
      logger: createEndpointLogger(false, defaultLocale),
      systemPrompt: "offline fixture",
      toolExecutionContext: rootlessToolExecutionContext(),
      user,
    }).finally(() => readInferenceState.mockRestore());

    const tool = result.tools?.["execute-tool"];
    expect(tool).toBeDefined();
    expect(result.systemPrompt).toContain(
      "Include an existing skill or favoriteId inside input",
    );
    expect(result.systemPrompt).toContain(
      "Use a favorite ID returned by favorites.",
    );
    expect(result.systemPrompt).toContain("Omit instanceId for local tools.");
    const schema = asSchema(tool?.inputSchema);
    const input = {
      prompt: "Delegate the offline fixture.",
      instructions: "Use one paragraph.",
      maxTurns: 2,
      rootFolderId: DefaultFolderId.INCOGNITO,
    };
    const invalid = await schema.validate?.({ toolName: "ai-run", input });
    expect(invalid).toMatchObject({ success: false });
    if (invalid?.success === false) {
      expect(invalid.error.message).toContain(
        "Include an existing skill or favoriteId inside input",
      );
    }
    for (const modelSource of [
      { skill: "fixture" },
      { favoriteId: "fixture" },
    ]) {
      expect(
        await schema.validate?.({
          toolName: "agent-run",
          input: { ...input, ...modelSource },
        }),
      ).toMatchObject({ success: true });
    }
    expect(
      await schema.validate?.({
        toolName: "ai-run",
        input: { ...input, skill: "  " },
      }),
    ).toMatchObject({ success: false });
  });

  it("reports an unrecognized flag without silently changing it to wait", () => {
    const bad = {
      toolName: "rename-thread",
      endloop: true,
      input: { title: "Plans" },
    };
    const message = argumentsSchema.safeParse(bad).error?.message;
    expect(message).toContain("Unknown key 'endloop'");
    expect(message).toContain("endLoop");
    expect(
      argumentsSchema
        .safeParse({ ...bad, callbackMode: "omit" })
        .error?.issues.some((issue) => issue.path.includes("callbackMode")),
    ).toBe(true);
    const nested = {
      toolName: "rename-thread",
      callbackMode: "wait",
      input: { title: "Plans", callbackMode: "endLoop" },
    };
    expect(argumentsSchema.safeParse(nested).error?.message).toContain(
      "Misplaced callbackMode",
    );
  });

  it("names every misplaced target field and shows which fields are optional", () => {
    const issues = unknownToolFields(
      toolInputToJsonSchema(rename),
      { name: "Plans", extra: true },
      "input",
    );
    expect(issues).toEqual([
      "Unknown keys 'name', 'extra' in input. Expected { title: string, description?: string }",
    ]);
  });

  it("shows the model how to correct unsupported image fields", () => {
    const imageSchema = z.object({
      prompt: z.string(),
      aspectRatio: z.enum(["1:1", "16:9"]).optional(),
      inputMediaUrl: z.string().optional(),
    });
    const validator = rawToolArgumentSchema(
      toolInputToJsonSchema(imageSchema),
      imageSchema,
    );
    const result = validator.safeParse({
      prompt: "An alpine lake",
      aspect_ratio: "16:9",
      resolution: "1920x1080",
      style: "watercolor",
      outputFormat: "png",
    });
    expect(result.error?.message).toContain("Use aspectRatio.");
    expect(result.error?.message).toContain("Omit resolution.");
    expect(result.error?.message).toContain("Describe the style in prompt");
    expect(result.error?.message).toContain(
      "Omit outputFormat. Use the generated image URL returned by the tool",
    );
    expect(
      validator.safeParse({
        prompt: "A watercolor of an alpine lake",
        aspectRatio: "16:9",
      }).success,
    ).toBe(true);
  });

  it("checks nested objects and arrays while allowing free-form record keys", () => {
    const schema = toolInputToJsonSchema(
      z.object({
        entries: z.array(rename),
        labels: z.record(z.string(), z.string()),
      }),
    );
    expect(
      unknownToolFields(
        schema,
        { entries: [{ title: "OK", extra: true }], labels: { custom: "OK" } },
        "input",
      ),
    ).toEqual([
      "Unknown key 'extra' in input.entries[0]. Expected { title: string, description?: string }",
    ]);
    expect(
      unknownToolFields(
        schema,
        { entries: '[{"title":"OK","extra":true}]' },
        "input",
      ),
    ).toHaveLength(1);
  });

  it("retains a conflicting nested envelope for the model to correct", () => {
    const ambiguous = {
      input: {
        toolName: "rename-thread",
        input: { title: "Plans" },
        title: "Conflicting title",
      },
    };
    expect(normalizeExecuteToolArgs(ambiguous)).toEqual(ambiguous);
    expect(argumentsSchema.safeParse(ambiguous).success).toBe(false);
  });

  it("validates remote input against the receiver's AI fields while accepting a server-supplied threadId", async () => {
    const user: JWTPublicPayloadType = {
      isPublic: true,
      leadId: crypto.randomUUID(),
      roles: [UserPermissionRole.PUBLIC],
    };
    const input = {
      threadId: crypto.randomUUID(),
      title: "Plans",
      name: "Typo",
    };
    const issues = await modelTargetIssues(
      "rename-thread",
      input,
      user,
      "remote-dispatch",
    );
    expect(issues).toEqual([
      "Unknown key 'name' in input. Expected { title: string, description?: string }",
    ]);
  });

  it("asks the model for a skill ID before dispatching ai-run with a display name or path", async () => {
    const user: JwtPrivatePayloadType = {
      isPublic: false,
      id: crypto.randomUUID(),
      leadId: crypto.randomUUID(),
      roles: [UserRole.CUSTOMER],
    };
    const prompt = "Offline fixture";
    const malformedIds = ["Custom skill display name", "/skills/example.md"];
    for (const skill of malformedIds) {
      const issues = await modelTargetIssues("ai-run", { prompt, skill }, user);
      expect(issues).toEqual([
        "Use the exact skill ID returned by skills, such as 'thea' or 'thea__cheap-smart'.",
      ]);
    }
    for (const input of [
      { prompt, skill: "thea__cheap-smart" },
      { prompt, skill: "devil'sAdvocate" },
      { prompt, skill: "gemini-4-carbon" },
      { prompt, skill: crypto.randomUUID() },
      { prompt, favoriteId: "thea-cheap", skill: malformedIds[0] },
    ]) {
      expect(await modelTargetIssues("ai-run", input, user)).toEqual([]);
    }
  });

  it("redacts secrets in open-ended data and in validation messages", () => {
    const raw = {
      toolName: "rename-thread",
      input: {
        name: "private text",
        headers: { authorization: "Bearer private" },
        apiKey: 1234,
      },
      callbackMode: "endLoop",
    };
    expect(toolArgsForLog(raw)).toEqual({
      toolName: "rename-thread",
      input: {
        name: "[redacted]",
        headers: { authorization: "[redacted]" },
        apiKey: "[redacted]",
      },
      callbackMode: "endLoop",
    });
    expect(safeToolIssues("name: rejected private text", raw)).toBe(
      "name: rejected [redacted]",
    );
  });
});
