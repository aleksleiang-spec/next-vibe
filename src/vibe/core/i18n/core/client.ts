"use client";

import { createContext, useContext } from "react";

import type {
  Countries,
  CountryInfo,
  CountryLanguage,
  Languages,
} from "./config";
import {
  availableCountries,
  defaultLocaleConfig,
  globalCountryInfo,
} from "./config";

// Translation context type with country support
interface TranslationContextType {
  language: Languages;
  country: Countries;
  locale: CountryLanguage;
  setLanguage: (lang: Languages) => void;
  setCountry: (country: Countries) => void;
  countries: readonly CountryInfo[];
  currentCountry: CountryInfo;
  changeLocale: (country: Countries, language?: Languages) => void;
  /** Set language and region together, in one navigation, unconstrained. */
  setLocale: (locale: CountryLanguage) => void;
}

// Default no-op handlers for context initialization
function defaultSetLanguage(): void {
  // No-op default - overridden by provider
}

function defaultSetCountry(): void {
  // No-op default - overridden by provider
}

function defaultChangeLocale(): void {
  // No-op default - overridden by provider
}

function defaultSetLocale(): void {
  // No-op default - overridden by provider
}

// Create context with default values
export const TranslationContext = createContext<TranslationContextType>({
  language: defaultLocaleConfig.language,
  country: defaultLocaleConfig.country,
  locale: `${defaultLocaleConfig.language}-${defaultLocaleConfig.country}`,
  setLanguage: defaultSetLanguage,
  setCountry: defaultSetCountry,
  countries: availableCountries,
  currentCountry: globalCountryInfo,
  changeLocale: defaultChangeLocale,
  setLocale: defaultSetLocale,
});

export function useTranslation(): TranslationContextType {
  return useContext(TranslationContext);
}
