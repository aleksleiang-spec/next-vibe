"use client";

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { Input } from "next-vibe/ui/components/input";
import { cn } from "next-vibe/unified-ui/_shared/cn";
import { type JSX, useState } from "react";

import { turnCreditLimitSchema } from "../chat/settings/constants";
import { scopedTranslation } from "../chat/settings/i18n";

/**
 * Credits-per-turn control, shared by the in-chat settings and the profile
 * Chat section. 0 = no limit; "No limit" saves 0 in one click.
 */
export function TurnCreditLimitInput({
  locale,
  value,
  onSave,
  disabled,
  compact,
}: {
  locale: CountryLanguage;
  value: number;
  onSave: (turnCreditLimit: number) => void;
  disabled?: boolean;
  /** Smaller input for dense rows (profile page). */
  compact?: boolean;
}): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const [draft, setDraft] = useState<string | null>(null);
  const parsed = turnCreditLimitSchema.safeParse(
    Number(draft ?? value.toString()),
  );
  const save = (next: number): void => {
    setDraft(null);
    onSave(next);
  };

  return (
    <Div className="flex items-center gap-2">
      <Input
        type="text"
        keyboardType="numeric"
        value={draft ?? value.toString()}
        aria-label={t("post.turnCreditLimit.label")}
        aria-invalid={!parsed.success}
        className={cn("w-20", compact && "h-8 text-sm")}
        onChangeText={setDraft}
      />
      <Button
        type="button"
        size="sm"
        disabled={disabled || !parsed.success || parsed.data === value}
        onClick={(): void => {
          if (parsed.success) {
            save(parsed.data);
          }
        }}
      >
        {t("post.turnCreditLimit.save")}
      </Button>
      <Button
        type="button"
        size="sm"
        variant="ghost"
        disabled={disabled || value === 0}
        onClick={(): void => save(0)}
      >
        {t("post.turnCreditLimit.noLimit")}
      </Button>
    </Div>
  );
}
