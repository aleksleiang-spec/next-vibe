"use client";

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { PauseCircle } from "next-vibe/ui/components/icons/PauseCircle";
import { Play } from "next-vibe/ui/components/icons/Play";
import { Link } from "next-vibe/ui/components/link";
import { Span } from "next-vibe/ui/components/span";
import type { JSX } from "react";

import { StreamErrorType } from "../../../../../ai-stream/repository/core/constants";
import { scopedTranslation as streamScopedTranslation } from "../../../../../ai-stream/stream/i18n";
import type { ChatMessage } from "../../../../db";
import { scopedTranslation } from "../i18n";

export function TurnPauseNotice({
  message,
  locale,
  isPublic,
  onContinue,
}: {
  message: Pick<ChatMessage, "content" | "metadata" | "errorType">;
  locale: CountryLanguage;
  isPublic: boolean;
  onContinue?: () => void;
}): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const { t: streamT } = streamScopedTranslation.scopedT(locale);
  const isOutputLimit = message.errorType === StreamErrorType.TURN_OUTPUT_LIMIT;
  const steps = message.metadata?.turnStepLimit;
  const creditPause = message.metadata?.turnCreditLimit;
  const isCreditPause = message.errorType === StreamErrorType.TURN_CREDIT_LIMIT;
  const isToolStepPause = message.errorType === StreamErrorType.TURN_STEP_LIMIT;
  const pauseText = isOutputLimit
    ? streamT("info.turnOutputLimit")
    : isCreditPause && creditPause
      ? streamT("info.turnCreditLimit", {
          used: creditPause.used.toString(),
          limit: creditPause.limit.toString(),
        })
      : steps !== undefined && isToolStepPause
        ? streamT("info.turnStepLimit", { steps: steps.toString() })
        : message.content;
  return (
    <Div className="flex items-start gap-2 rounded-2xl border border-border/40 bg-muted/40 px-4 py-2.5 text-muted-foreground">
      <PauseCircle className="mt-0.5 h-4 w-4 shrink-0" />
      <Div className="flex flex-col gap-1">
        <Span className="text-sm">{pauseText}</Span>
        {!isPublic && (isCreditPause || isToolStepPause) && (
          <Link
            href={`/${locale}/user/settings#chat`}
            className="text-sm text-primary underline underline-offset-2"
          >
            {isCreditPause
              ? streamT("info.raiseTurnCreditLimit")
              : streamT("info.raiseTurnStepLimit")}
          </Link>
        )}
      </Div>
      {onContinue && (
        <Button
          type="button"
          size="sm"
          variant="ghost"
          className="h-7 shrink-0 gap-1.5 px-2"
          onClick={onContinue}
        >
          <Play className="h-3.5 w-3.5" />
          {t("errorActions.continue")}
        </Button>
      )}
    </Div>
  );
}
