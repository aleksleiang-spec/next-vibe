import { describe, expect, it, mock } from "bun:test";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { success } from "next-vibe/core/route/response.schema";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { createEndpointLogger } from "next-vibe/logger/server";
import { Platform } from "next-vibe/platforms/platforms";
import { NavigationStackProvider } from "next-vibe/unified-ui/hooks/use-navigation-stack";
import type { JSX } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import definition from "./definition";

const mountQueryForm = mock((): undefined => undefined);
void mock.module("../unified-ui/hooks/use-endpoint-implementation", () => ({
  useEndpoint: mountQueryForm,
}));

const endpoint = definition.POST;
const logger = createEndpointLogger(false, defaultLocale);
const user: JwtPayloadType = { isPublic: true, leadId: "fixture-lead", roles: [] };

describe("ExecuteToolWidget compact history", () => {
  it("does not mount picker or connection query forms for rendered tool results", async () => {
    const { EndpointRenderer } = await import(
      "../unified-ui/renderers/web/EndpointRenderer"
    );
    const { ExecuteToolWidget } = await import("./widget");

    function card(toolName: string, result: string): JSX.Element {
      return (
        <EndpointRenderer
          endpoint={endpoint}
          widget={<ExecuteToolWidget />}
          data={{ toolName, input: {} }}
          response={success({ result })}
          user={user}
          logger={logger}
          locale={defaultLocale}
          platform={Platform.NEXT_PAGE}
          disabled
        />
      );
    }
    const markup = renderToStaticMarkup(
      <NavigationStackProvider>
        {card("cortex-read", "stored local result")}
        {card("peer__cortex-read", "stored remote result")}
      </NavigationStackProvider>,
    );

    expect(mountQueryForm).not.toHaveBeenCalled();
    expect(markup).toContain("stored remote result");
  });
});
