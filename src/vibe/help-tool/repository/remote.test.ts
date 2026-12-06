import { expect, it, spyOn } from "bun:test";

import { defaultLocale } from "../../core/i18n/core/config";
import { ErrorResponseTypes, fail } from "../../core/route/response.schema";
import * as remoteRunner from "../../execute-tool/repository/run-endpoint-remote";
import type { JwtPrivatePayloadType } from "../../identity/auth/types";
import { UserPermissionRole } from "../../identity/roles/enum";
import { createEndpointLogger } from "../../logger/server";
import { Platform } from "../../platforms/platforms";
import { RemoteConnectionRepository } from "../../remote-connection/repository";
import helpDefinition from "../definition";
import { scopedTranslation } from "../i18n";
import { getToolsFromRemoteInstance } from "./remote";

it("keeps the snapshot and cancels remaining enrichment when the caller disconnects", async () => {
  const instanceId = "fixture-peer";
  const user: JwtPrivatePayloadType = {
    isPublic: false,
    id: "00000000-0000-4000-8000-000000000001",
    leadId: "00000000-0000-4000-8000-000000000002",
    roles: [UserPermissionRole.CUSTOMER],
  };
  const controller = new AbortController();
  const { t } = scopedTranslation.scopedT(defaultLocale);
  const connection = spyOn(
    RemoteConnectionRepository,
    "getConnectionForInstance",
  ).mockResolvedValue({
    transportMode: "reverse-ws",
    remoteTransportMode: "direct-http",
    remoteUrl: "https://example.test",
    localUrl: null,
    token: "fixture-token",
    leadId: user.leadId,
    isReverseEntry: true,
    capabilities: ["first", "second"].map((toolName) => ({
      toolName,
      instanceId,
      title: toolName,
      description: "Fixture tool",
      isAsync: true,
      executionMode: "via-execute-route",
      fields: {
        children: {
          query: {
            type: "form_field",
            fieldType: "string",
            usage: { request: true },
          },
        },
      },
    })),
  });
  const run = spyOn(remoteRunner, "runEndpointRemote").mockImplementation(
    ({ toolExecutionContext }) => {
      expect(toolExecutionContext?.abortSignal).toBe(controller.signal);
      controller.abort();
      return Promise.resolve(
        fail({
          message: t("get.errors.server.title"),
          errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
        }),
      );
    },
  );
  const logger = createEndpointLogger(false, defaultLocale);
  const warn = spyOn(logger, "warn").mockImplementation(() => undefined);
  try {
    const result = await getToolsFromRemoteInstance(
      instanceId,
      helpDefinition.GET.requestSchema.parse({}),
      user,
      defaultLocale,
      Platform.AI,
      logger,
      true,
      controller.signal,
    );

    expect(run).toHaveBeenCalledTimes(1);
    expect(result).toMatchObject({
      success: true,
      data: {
        tools: [
          {
            name: "fixture-peer__first",
            parameters: { properties: { query: { type: "string" } } },
          },
          {
            name: "fixture-peer__second",
            parameters: { properties: { query: { type: "string" } } },
          },
        ],
      },
    });
    expect(warn).toHaveBeenCalledWith(
      "[Tool Help] Remote schema lookup did not supply a result",
      expect.objectContaining({
        failureStage: "caller-aborted",
        snapshotParametersAvailable: true,
      }),
    );
  } finally {
    run.mockRestore();
    connection.mockRestore();
    warn.mockRestore();
  }
});
