"use client";

import { coreClientEnv as envClient } from "next-vibe/core/env-client";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { broadcastAuthChange } from "next-vibe/identity/auth/tab-sync";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { isDefaultAdminPassword } from "next-vibe/identity/default-admin-password";
import { SETUP_PATH_SEGMENT } from "next-vibe/identity/setup-state";
import type { Platform } from "next-vibe/platforms/platforms";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { Section } from "next-vibe/ui/components/section";
import { Span } from "next-vibe/ui/components/span";
import { P } from "next-vibe/ui/components/typography";
import { useLogger } from "next-vibe/ui/hooks/use-logger";
import { assignUrl } from "next-vibe/ui/lib/location";
import { useApiMutation } from "next-vibe/unified-ui/hooks/use-api-mutation";
import { EndpointsPage } from "next-vibe/unified-ui/renderers/web/EndpointsPage";
import { useCallback, useState, useSyncExternalStore } from "react";

import type { DEV_SEED_USERS } from "@/user/dev-seed-users";
import loginEndpoints from "@/user/public/login/definition";
import { scopedTranslation } from "@/user/public/login/i18n";

const subscribeToHydration = (): (() => void) => () => undefined;

interface LoginFormProps {
  locale: CountryLanguage;
  callbackUrl?: string;
  prefillEmail?: string;
  user: JwtPayloadType;
  devSeedPassword: string | null;
  devSeedUsers: typeof DEV_SEED_USERS | null;
  platform: Platform;
}

/**
 * Dev-only quick login buttons for seeded test users
 */
function DevQuickLogin({
  locale,
  callbackUrl,
  devSeedPassword,
  devSeedUsers,
  user,
}: {
  locale: CountryLanguage;
  callbackUrl?: string;
  devSeedPassword: string | null;
  devSeedUsers: typeof DEV_SEED_USERS | null;
  user: JwtPayloadType;
}): React.JSX.Element | null {
  const { t } = scopedTranslation.scopedT(locale);
  const [loadingEmail, setLoadingEmail] = useState<string | null>(null);
  const logger = useLogger();
  // Typed login mutation — the client route handler attaches CSRF + cookies.
  const loginMutation = useApiMutation(loginEndpoints.POST, logger, user);

  const handleQuickLogin = useCallback(
    async (email: string) => {
      setLoadingEmail(email);
      const result = await loginMutation.mutateAsync({
        requestData: {
          email,
          password: devSeedPassword ?? "",
          rememberMe: true,
        },
      });
      if (result.success) {
        broadcastAuthChange("login", logger);
        const target = isDefaultAdminPassword(devSeedPassword)
          ? `/${locale}/${SETUP_PATH_SEGMENT}`
          : (callbackUrl ?? `/${locale}`);
        assignUrl(target);
      } else {
        setLoadingEmail(null);
      }
    },
    [locale, callbackUrl, devSeedPassword, loginMutation, logger],
  );

  return (
    <Div className="mt-6 rounded-xl border border-dashed bg-card/50 p-4">
      <P className="mb-3 text-center text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {t("dev.quickLogin")}
      </P>
      <Div className="flex flex-col gap-2">
        {devSeedUsers?.map((seedUser) => (
          <Button
            key={seedUser.email}
            variant="outline"
            disabled={loadingEmail !== null}
            onClick={() => handleQuickLogin(seedUser.email)}
            className="h-11 justify-between bg-card"
          >
            <Span>{seedUser.email}</Span>
            <Span className="text-xs text-muted-foreground">
              {seedUser.role}
            </Span>
          </Button>
        ))}
      </Div>
    </Div>
  );
}

/**
 * Client component for login form with redirect handling
 * Uses EndpointsPage with custom onSuccess logic for redirects
 */
export function LoginForm({
  locale,
  callbackUrl,
  prefillEmail,
  user,
  devSeedPassword,
  devSeedUsers,
  platform,
}: LoginFormProps): React.JSX.Element {
  const logger = useLogger();
  const [redirecting, setRedirecting] = useState(false);
  const hydrated = useSyncExternalStore(
    subscribeToHydration,
    () => true,
    () => false,
  );

  return (
    <>
      {/* Keep credentials out of native submissions until React owns the form,
          and lock the form during post-login redirect so a second tap cannot
          dispatch a duplicate login POST that navigation aborts (3e4e9qnqGcdAcT_q). */}
      <Section inert={!hydrated || redirecting}>
        <EndpointsPage
          logger={logger}
          endpoint={loginEndpoints}
          locale={locale}
          user={user}
          platform={platform}
          endpointOptions={{
            create: {
              ...(prefillEmail
                ? { initialState: { email: prefillEmail } }
                : {}),
              mutationOptions: {
                onSuccess: ({ requestData }) => {
                  setRedirecting(true);
                  const usedDefaultPassword = isDefaultAdminPassword(
                    requestData.password,
                  );
                  const target = usedDefaultPassword
                    ? `/${locale}/${SETUP_PATH_SEGMENT}`
                    : (callbackUrl ?? `/${locale}`);
                  assignUrl(target);
                },
              },
            },
          }}
        />
      </Section>
      {envClient.NODE_ENV === "development" && devSeedUsers !== null && (
        <DevQuickLogin
          locale={locale}
          callbackUrl={callbackUrl}
          devSeedPassword={devSeedPassword}
          devSeedUsers={devSeedUsers}
          user={user}
        />
      )}
    </>
  );
}
