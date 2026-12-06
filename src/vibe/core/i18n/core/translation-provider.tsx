"use client";
import { useLogger } from "next-vibe/ui/hooks/use-logger";
import { useRouter } from "next-vibe/ui/hooks/use-navigation";
import { usePathname } from "next-vibe/ui/hooks/use-pathname";
import { setCookie } from "next-vibe/ui/lib/cookies";
import { setDocumentLang } from "next-vibe/ui/lib/css-vars";
import { assignUrl, getCurrentSearch } from "next-vibe/ui/lib/location";
import { storage } from "next-vibe/ui/lib/storage";
import {
  type JSX,
  type ReactNode,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { z } from "zod";

import { LOCALE_COOKIE_NAME } from "@/env/constants";

import { languageConfig } from "..";
import { TranslationContext } from "./client";
import {
  isClientLanguageLoaded,
  loadClientLanguage,
  setActiveClientLanguage,
} from "./client-language-switch";
import type { CountryLanguage, Languages } from "./config";
import {
  availableCountries,
  Countries,
  CountryLanguageValues,
  globalCountryInfo,
} from "./config";
import {
  getLanguageAndCountryFromLocale,
  getLanguageFromLocale,
  htmlLang,
  languageForCountry,
} from "./language-utils";

// Translation provider props
interface TranslationProviderProps {
  children: ReactNode;
  currentLocale: CountryLanguage;
}

const noopSubscribe = (): (() => void) => () => undefined;
const routeLocaleSchema = z.enum(CountryLanguageValues);

// false during SSR + hydration, true on the client afterwards
function useIsMounted(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

// Translation provider component
export function TranslationProvider({
  children,
  currentLocale,
}: TranslationProviderProps): JSX.Element {
  const pathname = usePathname();
  const router = useRouter();
  const mounted = useIsMounted();
  const logger = useLogger();

  // The root loader can be reused during navigation. Prefer the active route.
  const routeLocale =
    routeLocaleSchema.safeParse(pathname?.split("/")[1]).data ?? currentLocale;
  const routeLanguage = getLanguageFromLocale(routeLocale);
  // Browser bundles hold only the languages loaded so far. A route in another
  // language (back/forward, a link to /de-DE/...) keeps the last complete
  // locale on screen until its dictionaries arrive, so nothing flashes English.
  const routeReady = isClientLanguageLoaded(routeLanguage);
  const [readyLocale, setReadyLocale] = useState<CountryLanguage>(routeLocale);
  const shownLocale = routeReady ? routeLocale : readyLocale;
  const { language, country } = getLanguageAndCountryFromLocale(shownLocale);

  useEffect(() => {
    if (routeReady) {
      setActiveClientLanguage(routeLanguage);
      return undefined;
    }
    const run = { live: true };
    const settle = async (): Promise<void> => {
      const ok = await loadClientLanguage(routeLanguage);
      if (!run.live) {
        return;
      }
      if (!ok) {
        // A dictionary chunk failed: let the server render the page instead.
        logger.warn("Language chunks failed to load, reloading the page", {
          language: routeLanguage,
        });
        assignUrl(`${pathname ?? ""}${getCurrentSearch()}`);
        return;
      }
      setActiveClientLanguage(routeLanguage);
      setReadyLocale(routeLocale);
    };
    void settle();
    return (): void => {
      run.live = false;
    };
  }, [routeReady, routeLanguage, routeLocale, pathname, logger]);

  // Find the current country info
  const currentCountry =
    availableCountries.find((c) => c.code === country) ||
    availableCountries.find((c) => c.code === Countries.GLOBAL) ||
    globalCountryInfo;

  // Swap the locale segment of the current path, client-side. A language
  // change first loads the new language's dictionaries for every evaluated
  // scope (client-language-switch), so the re-render after the push is fully
  // translated; only a failed chunk falls back to a full navigation.
  const navigateToLocale = (newLocale: CountryLanguage): void => {
    if (!pathname) {
      return;
    }
    const pathSegments = pathname.split("/");
    if (pathSegments.length > 1 && pathSegments[1]) {
      const currentLocaleInPath = pathSegments[1];
      const newPath = `${pathname.replace(
        `/${currentLocaleInPath}`,
        `/${newLocale}`,
      )}${getCurrentSearch()}`;
      const newLanguage = getLanguageFromLocale(newLocale);
      if (newLanguage === language) {
        router.push(newPath, { scroll: false });
        return;
      }
      const switchLanguage = async (): Promise<void> => {
        const ok = await loadClientLanguage(newLanguage);
        if (!ok) {
          logger.warn("Language chunks failed to load, switching by reload", {
            language: newLanguage,
          });
          assignUrl(newPath);
          return;
        }
        setActiveClientLanguage(newLanguage);
        router.push(newPath, { scroll: false });
      };
      void switchLanguage();
    }
  };

  // Custom setLanguage that also updates the URL and cookies
  const setLanguage = async (lang: Languages): Promise<void> => {
    if (!mounted) {
      return;
    }

    const newLocale: CountryLanguage = `${lang}-${country}`;

    // Save to storage
    await storage.setItem(LOCALE_COOKIE_NAME, newLocale, logger);
    await setCookie(LOCALE_COOKIE_NAME, newLocale, logger);

    // Update URL to reflect language change
    navigateToLocale(newLocale);
  };

  // Custom setCountry that also updates localStorage and cookies
  const setCountry = async (newCountry: Countries): Promise<void> => {
    if (!mounted) {
      return;
    }

    const newLocale: CountryLanguage = `${language}-${newCountry}`;

    // Save to storage
    await storage.setItem(LOCALE_COOKIE_NAME, newLocale, logger);
    await setCookie(LOCALE_COOKIE_NAME, newLocale, logger);

    // Update URL to reflect country change
    navigateToLocale(newLocale);
  };

  // Function to change both country and language at once
  const changeLocale = async (
    newCountry: Countries,
    preferredLanguage: Languages = language,
  ): Promise<void> => {
    if (!mounted) {
      return;
    }

    const countryInfo = languageConfig.countryInfo[newCountry];
    const newLocale: CountryLanguage = `${languageForCountry(countryInfo, preferredLanguage)}-${newCountry}`;

    // Save to storage (single write, no intermediate states)
    await storage.setItem(LOCALE_COOKIE_NAME, newLocale, logger);
    await setCookie(LOCALE_COOKIE_NAME, newLocale, logger);

    // Single navigation - replace the locale segment in the path
    navigateToLocale(newLocale);
  };

  // Exact language + region pair, one storage write, one navigation
  const setLocale = async (newLocale: CountryLanguage): Promise<void> => {
    if (!mounted) {
      return;
    }
    await storage.setItem(LOCALE_COOKIE_NAME, newLocale, logger);
    await setCookie(LOCALE_COOKIE_NAME, newLocale, logger);
    navigateToLocale(newLocale);
  };

  useEffect(() => {
    setDocumentLang(htmlLang(shownLocale), "ltr");
  }, [shownLocale]);

  // Seed the saved preference when there isn't one.
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    async function initializeLocale(): Promise<void> {
      // Only save to localStorage if no preference exists (respect existing localStorage)
      const savedLocale = await storage.getItem(LOCALE_COOKIE_NAME, logger);
      if (!savedLocale && routeLocale) {
        await storage.setItem(LOCALE_COOKIE_NAME, routeLocale, logger);
        await setCookie(LOCALE_COOKIE_NAME, routeLocale, logger);
      }
    }
    void initializeLocale();
  }, [routeLocale, logger]);

  return (
    <TranslationContext.Provider
      value={{
        language,
        country,
        setLanguage,
        setCountry,
        locale: `${language}-${country}`,
        countries: availableCountries,
        currentCountry,
        changeLocale,
        setLocale,
      }}
    >
      {children}
    </TranslationContext.Provider>
  );
}
