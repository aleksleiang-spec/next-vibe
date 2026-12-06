/**
 * Shared Root Layout Logic
 * Platform-agnostic providers and setup used by both web and native layouts
 */

import type { AgentEnvAvailability } from "next-vibe/agent/env-availability";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { TranslationProvider } from "next-vibe/core/i18n/core/translation-provider";
import { TabIdentitySync } from "next-vibe/identity/auth/tab-identity-sync";
import { ErrorBoundary } from "next-vibe/ui/components/error-boundary";
import {
  type ThemePreference,
  ThemeProvider,
} from "next-vibe/ui/components/theme-provider";
import { Toaster } from "next-vibe/ui/components/toaster";
import { LoggerProvider } from "next-vibe/ui/hooks/logger-provider";
import { LocaleQueryRefresh } from "next-vibe/unified-ui/hooks/locale-query-refresh";
import { QueryProvider } from "next-vibe/unified-ui/hooks/query-provider";
import type { JSX, ReactNode } from "react";

import { WebVitalsProvider } from "@/analytics/web-vitals/reporter-provider";

import { RootAgentAvailability } from "./_components/root-agent-availability";

export function RootProviders({
  locale,
  theme,
  availability,
  verifiedCrawler = false,
  children,
}: {
  locale: CountryLanguage;
  theme?: ThemePreference;
  availability: AgentEnvAvailability;
  verifiedCrawler?: boolean;
  children: ReactNode;
}): JSX.Element {
  return (
    <QueryProvider isolateServerRender>
      {/* Logger outermost (after the query cache): the theme cookie/storage
          sync needs it to report storage failures. */}
      <LoggerProvider locale={locale}>
        <ThemeProvider
          attribute="class"
          defaultTheme={theme ?? "dark"}
          enableSystem={true}
        >
          <TranslationProvider currentLocale={locale}>
            <LocaleQueryRefresh />
            <RootAgentAvailability availability={availability}>
              <ErrorBoundary locale={locale}>{children}</ErrorBoundary>
              {!verifiedCrawler && <WebVitalsProvider locale={locale} />}
              <TabIdentitySync />
              <Toaster />
            </RootAgentAvailability>
          </TranslationProvider>
        </ThemeProvider>
      </LoggerProvider>
    </QueryProvider>
  );
}
