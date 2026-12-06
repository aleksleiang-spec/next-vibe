/**
 * The standard MCP server's endpoint-backed tool source.
 */
import "server-only";

import { getEnvAvailability } from "../../../agent/env-availability";
import { getUnavailableModelIds } from "../../../agent/models/all-models";
import type { IDefinitionLoader } from "../../../core/definition/loader";
import type { CountryLanguage } from "../../../core/i18n/core/config";
import { permissionsRegistry } from "../../../core/permissions/registry";
import {
  definitionsRegistry,
  type IDefinitionsRegistry,
} from "../../../core/route/definitions-registry";
import type { JwtPayloadType } from "../../../identity/auth/types";
import { filterUserPermissionRoles } from "../../../identity/roles/enum";
import type { EndpointLogger } from "../../../logger/types";
import { Platform } from "../../platforms";
import { MCPRegistry, mcpRegistry } from "../registry";
import { endpointToMCPTool } from "./converter";
import { MCPToolSourceProtocol } from "./tool-source-protocol";

export function createMCPProtocolHandler(
  logger: EndpointLogger,
  locale: CountryLanguage,
  user: JwtPayloadType,
  registry?: MCPRegistry,
  defRegistry?: IDefinitionsRegistry,
  definitionLdr?: IDefinitionLoader,
): MCPToolSourceProtocol {
  const effectiveRegistry =
    registry ??
    (definitionLdr || defRegistry
      ? new MCPRegistry(defRegistry, definitionLdr)
      : mcpRegistry);
  const effectiveDefinitions = defRegistry ?? definitionsRegistry;

  return new MCPToolSourceProtocol(logger, {
    initialize: () => effectiveRegistry.initialize(logger),
    list: async () => {
      // Get full endpoints with field information for proper schema generation
      const endpoints = await effectiveDefinitions.getEndpointsForUser(
        Platform.MCP,
        user,
        logger,
      );

      // MCP tool discovery is opt-in: only expose endpoints marked MCP_VISIBLE.
      // Execution uses opt-out semantics (MCP_OFF/CLI_OFF), but listing is separate.
      const discoverableEndpoints = endpoints.filter(
        (endpoint) =>
          permissionsRegistry.checkMcpDiscoveryAccess(endpoint.allowedRoles)
            .allowed,
      );

      if (discoverableEndpoints.length === 0) {
        return { tools: [] };
      }

      // Convert to MCP tool format with proper JSON Schema and translated descriptions
      const userRoles = filterUserPermissionRoles(user.roles);
      const unavailableModelIds = getUnavailableModelIds(
        await getEnvAvailability(),
      );
      const tools = discoverableEndpoints.map((endpoint) =>
        endpointToMCPTool(endpoint, locale, userRoles, unavailableModelIds),
      );

      return { tools };
    },
    call: (params, requestId, signal) =>
      effectiveRegistry.executeTool(
        {
          toolName: params.name,
          data: params.arguments ?? {},
          user,
          locale,
          requestId,
          timestamp: Date.now(),
          logger,
          platform: Platform.MCP,
          signal,
        },
        logger,
      ),
  });
}
