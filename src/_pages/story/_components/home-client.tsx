"use client";

import type { ModelCountsByContentLevel } from "next-vibe/agent/models/all-models";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { Main } from "next-vibe/ui/components/main";
import { useSearchParams } from "next-vibe/ui/hooks/use-navigation";
import { getElementById } from "next-vibe/ui/lib/dom";
import { getCurrentUrl, silentReplaceState } from "next-vibe/ui/lib/location";
import type { JSX } from "react";
import { useEffect, useState } from "react";

import type { ActiveSide } from "./split-hero";
import { SplitHero } from "./split-hero";
import { UniverseContent } from "./universe-content";

interface HomeClientProps {
  locale: CountryLanguage;
  totalToolCount: number;
  totalModelCount: number;
  totalProviderCount: number;
  modelCountsByTier: ModelCountsByContentLevel;
  hasUser: boolean;
}

const VALID_TABS = ["unbottled", "personal", "nextvibe", "referral"] as const;
type TabId = (typeof VALID_TABS)[number];

function isValidTab(value: string | null): value is TabId {
  return VALID_TABS.includes(value as TabId);
}

export function HomeClient({
  locale,
  totalToolCount,
  totalModelCount,
  totalProviderCount,
  modelCountsByTier,
  hasUser,
}: HomeClientProps): JSX.Element {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  const [activeSide, setActiveSide] = useState<ActiveSide>(
    isValidTab(tabParam) ? tabParam : null,
  );

  // Sync active side when the ?tab= param changes (adjust state during render)
  const [prevTabParam, setPrevTabParam] = useState(tabParam);
  if (tabParam !== prevTabParam) {
    setPrevTabParam(tabParam);
    if (isValidTab(tabParam)) {
      setActiveSide(tabParam);
    }
  }

  useEffect(() => {
    if (isValidTab(tabParam)) {
      setTimeout(() => {
        const el = getElementById("universe-content");
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 150);
    }
  }, [tabParam]);

  function handleSideChange(side: ActiveSide): void {
    setActiveSide(side);
    if (side !== null) {
      const url = new URL(getCurrentUrl());
      url.searchParams.set("tab", side);
      url.hash = "universe-content";
      silentReplaceState(url.toString());
      setTimeout(() => {
        const el = getElementById("universe-content");
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } else {
      const url = new URL(getCurrentUrl());
      url.searchParams.delete("tab");
      url.hash = "";
      silentReplaceState(url.toString());
    }
  }

  return (
    <Main className="flex flex-col w-full">
      <SplitHero
        locale={locale}
        totalToolCount={totalToolCount}
        totalModelCount={totalModelCount}
        onSideChange={handleSideChange}
      />
      <UniverseContent
        locale={locale}
        totalToolCount={totalToolCount}
        totalModelCount={totalModelCount}
        totalProviderCount={totalProviderCount}
        modelCountsByTier={modelCountsByTier}
        activeSide={activeSide}
        onSideChange={handleSideChange}
        hasUser={hasUser}
      />
    </Main>
  );
}
