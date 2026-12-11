"use client";

import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { ArrowRight } from "next-vibe/ui/components/icons/ArrowRight";
import { Input } from "next-vibe/ui/components/input";
import { Span } from "next-vibe/ui/components/span";
import type { JSX } from "react";
import { useState } from "react";

import type { HelpT } from "./i18n";

export function RecordSearchRow({
  title,
  description,
  details,
}: {
  title: string;
  description?: string;
  details?: string;
}): JSX.Element {
  return (
    <Span className="block min-w-0 flex-1 text-left">
      <Span className="block break-words text-sm font-medium">{title}</Span>
      {description && (
        <Span className="block break-words text-xs text-muted-foreground">
          {description}
        </Span>
      )}
      {details && (
        <Span className="mt-0.5 block break-words text-xs text-muted-foreground">
          {details}
        </Span>
      )}
    </Span>
  );
}

export function RecordSearch({
  targets,
  onSearch,
  t,
}: {
  targets: readonly { label: string; alias: string; field: string }[];
  onSearch: (alias: string, field: string, value: string) => void;
  t: HelpT;
}): JSX.Element {
  const [draft, setDraft] = useState("");
  const value = draft.trim();

  return (
    <Div className="flex flex-wrap items-end gap-2">
      <Input
        type="text"
        value={draft}
        autoComplete="off"
        maxLength={200}
        onChange={(event) => setDraft(event.target.value)}
        aria-label={t("catalog.recordPlaceholder")}
        placeholder={t("catalog.recordPlaceholder")}
        className="min-w-0 basis-56 grow"
      />
      {targets.map((target) => (
        <Button
          key={`${target.alias}:${target.field}`}
          type="button"
          variant="outline"
          disabled={!value}
          onClick={() => onSearch(target.alias, target.field, value)}
        >
          {target.label}
          <ArrowRight className="size-4" />
        </Button>
      ))}
    </Div>
  );
}
