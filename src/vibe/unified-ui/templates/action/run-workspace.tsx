"use client";

import { Div } from "next-vibe/ui/components/div";
import { LoadingBlock } from "next-vibe/ui/components/loading-block";
import { Section } from "next-vibe/ui/components/section";
import { H2 } from "next-vibe/ui/components/typography";
import { type JSX, type ReactNode, useState } from "react";

import { cn } from "../../_shared/cn";

/** Retain the last completed result when a new request replaces the response. */
export function useLastCompletedRun<T>(
  result: T | undefined,
  pending: boolean,
  inputKey: string,
): { result: T | undefined; previous: boolean } {
  const [run, remember] = useState(() => ({
    pending,
    startedWith: inputKey,
    completedWith: inputKey,
    result: pending ? undefined : result,
  }));
  const startedWith = pending && !run.pending ? inputKey : run.startedWith;
  const justCompleted =
    !pending && result !== undefined && result !== run.result;
  const latest = justCompleted ? result : run.result;
  const completedInput = run.pending ? startedWith : inputKey;
  const completedWith = justCompleted ? completedInput : run.completedWith;
  if (pending !== run.pending || justCompleted) {
    remember({ pending, startedWith, completedWith, result: latest });
  }
  return {
    result: latest,
    previous:
      latest !== undefined &&
      (pending || result === undefined || completedWith !== inputKey),
  };
}

export function RunWorkspace({
  editor,
  result,
  resultTitle,
  resultStatus,
  pendingLabel,
  split,
}: {
  editor: ReactNode;
  result?: ReactNode;
  resultTitle: string;
  resultStatus?: string;
  pendingLabel?: string;
  split: boolean;
}): JSX.Element {
  const hasOutput = Boolean(result || pendingLabel);
  return (
    <Div className="@container min-w-0 px-4 pb-4">
      <Div className="sr-only" aria-live="polite" aria-atomic="true">
        {resultStatus}
      </Div>
      <Div
        className={cn(
          "grid min-w-0 items-start gap-5",
          split && hasOutput && "@5xl:grid-cols-2",
        )}
      >
        <Div
          className={cn(
            "w-full min-w-0 max-w-3xl",
            split && !hasOutput && "mx-auto",
          )}
        >
          {editor}
        </Div>
        {hasOutput && (
          <Section
            ariaLabel={resultTitle}
            className="flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-4"
          >
            <H2 className="border-0 pb-0 text-base font-semibold">
              {resultTitle}
            </H2>
            {pendingLabel && (
              <LoadingBlock announce size="sm" message={pendingLabel} />
            )}
            {result}
          </Section>
        )}
      </Div>
    </Div>
  );
}
