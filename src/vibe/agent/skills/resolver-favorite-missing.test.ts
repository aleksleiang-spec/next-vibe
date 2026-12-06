import { expect, it, mock, spyOn } from "bun:test";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import type { JwtPrivatePayloadType } from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { createEndpointLogger } from "next-vibe/logger/server";
import type { EndpointLogger } from "next-vibe/logger/types";

import * as favorites from "./favorites/repository";
import { resolveFavorite } from "./resolver";

it("identifies which owner-scoped favorite lookup missed", async () => {
  const findFavorite = spyOn(favorites, "resolveFavoriteConfig").mockResolvedValue(
    null,
  );
  const user: JwtPrivatePayloadType = {
    isPublic: false,
    id: crypto.randomUUID(),
    leadId: crypto.randomUUID(),
    roles: [UserPermissionRole.CUSTOMER],
  };
  const error = mock<EndpointLogger["error"]>();
  const warn = mock<EndpointLogger["warn"]>();
  const logger = { ...createEndpointLogger(false, defaultLocale), error, warn };
  try {
    expect(await resolveFavorite("thea", user.id, user, logger, defaultLocale))
      .toBeNull();
    expect(findFavorite).toHaveBeenCalledWith("thea", user.id);
    expect(error).toHaveBeenCalledWith(
      "[Headless AI] Favorite not found",
      expect.objectContaining({
        refusalDetail: {
          lookupKind: "slug",
          matchesBuiltInSkill: true,
          fallbackSkillSupplied: false,
        },
      }),
    );
    expect(
      await resolveFavorite(
        "thea__brilliant",
        user.id,
        user,
        logger,
        defaultLocale,
        "thea",
      ),
    ).toBeNull();
    expect(warn).toHaveBeenCalledWith(
      "[Headless AI] Favorite not found, falling back to skill",
      expect.objectContaining({
        refusalDetail: {
          lookupKind: "skill-variant",
          matchesBuiltInSkill: true,
          fallbackSkillSupplied: true,
        },
      }),
    );
  } finally {
    findFavorite.mockRestore();
  }
});
