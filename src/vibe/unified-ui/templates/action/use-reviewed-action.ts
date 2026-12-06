"use client";

import { addWindowListener } from "next-vibe/ui/lib/dom";
import { getSessionItem, removeSessionItem, setSessionItem } from "next-vibe/ui/lib/storage";
import { useEffect, useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { z } from "zod";

import {
  type UiActionEvaluation,
  type UiActionRequest,
  type UiActionResult,
  uiActionEvaluationSchema,
  uiActionResultSchema,
} from "../../../core/definition/ui-action-result";
import type { ResponseType } from "../../../core/route/response.schema";
import type { EndpointLogger } from "../../../logger/types";
import { type ActionReview, resolveActionEvaluation, resolveActionResult } from "./model";
import type { ActionReviewRequest } from "./quote-schema";

type Review<T> = { input: T; review: ActionReview };

export type ActionState<T> =
  | { kind: "editing"; error?: string; input?: T }
  | { kind: "checking"; recovering?: true }
  | ({ kind: "review" } & Review<T>)
  | ({ kind: "confirming" } & Review<T>)
  | ({ kind: "uncertain" } & Review<T>)
  | { kind: "result"; result: UiActionResult; input: T };

type Execution = { result?: UiActionResult; secret?: string };

interface ActionOptions<T> {
  logger: EndpointLogger;
  /** Include the authenticated viewer, endpoint and bound target. */
  storageKey: string;
  inputSchema: z.ZodType<T>;
  initialInput?: T;
  action: UiActionRequest["action"];
  records: UiActionRequest["selection"]["records"];
  scope: { kind: "platform" } | { kind: "self"; userId: string };
  evaluate: (input: T, review: ActionReviewRequest) => Promise<ResponseType<UiActionEvaluation>>;
  execute: (input: T, review: Required<ActionReviewRequest>) => Promise<ResponseType<Execution>>;
  onResult?: (result: UiActionResult) => void;
}

const savedReviewSchema = uiActionEvaluationSchema.shape.outcome.options[0];

export function useReviewedAction<T>(options: ActionOptions<T>): {
  state: ActionState<T>;
  secret: string | undefined;
  check: (input: T) => void;
  confirm: () => void;
  recover: () => void;
  edit: () => void;
  clearSecret: () => void;
} {
  const [state, setState] = useState<ActionState<T>>({ kind: "editing" });
  const [secret, setSecret] = useState<string>();
  const current = useRef(options);
  current.current = options;
  const busy = useRef(false);
  const mounted = useRef(false);
  const secretEpoch = useRef(0);

  const clearSecret = (): void => {
    secretEpoch.current += 1;
    setSecret(undefined);
  };

  function showResult(input: T, result: UiActionResult, oneTimeSecret?: string): void {
    setState({ kind: "result", input, result });
    setSecret(oneTimeSecret);
    current.current.onResult?.(result);
  }

  function persist(input: T, review: ActionReview): void {
    const { logger, storageKey, inputSchema } = current.current;
    const parsedInput = inputSchema.safeParse(input);
    if (!parsedInput.success) {
      return;
    }
    const evaluation: UiActionEvaluation = {
      version: 1,
      action: review.action,
      selection: review.selection,
      outcome: { status: "eligible", quoteId: review.quoteId, effects: review.effects },
    };
    setSessionItem(storageKey, JSON.stringify({ input: parsedInput.data, evaluation }), logger);
  }

  async function evaluate(input: T, quote: ActionReviewRequest, previous?: ActionReview): Promise<void> {
    if (busy.current) {
      return;
    }
    const { action, records, scope, evaluate: load, logger, storageKey } = current.current;
    busy.current = true;
    setState(previous ? { kind: "checking", recovering: true } : { kind: "checking" });
    try {
      const response = await load(input, quote);
      if (!mounted.current) {
        return;
      }
      const parsed = response.success && uiActionEvaluationSchema.safeParse(response.data);
      const reportedScope = parsed && parsed.success ? parsed.data.selection.scope : undefined;
      if (!parsed || !parsed.success || !reportedScope ||
          reportedScope.kind !== scope.kind ||
          (scope.kind === "self" && reportedScope.kind === "self" && scope.userId !== reportedScope.userId)) {
        setState(previous
          ? { kind: "uncertain", input, review: previous }
          : { kind: "editing", input, error: "unavailable" });
        return;
      }
      const request: UiActionRequest = {
        action,
        selection: {
          records,
          requestRevision: quote.requestRevision,
          scope: previous?.selection.scope ?? reportedScope,
        },
        quoteId: quote.quoteId,
      };
      const next = resolveActionEvaluation(request, parsed.data);
      switch (next.kind) {
        case "review":
          persist(input, next.review);
          setState({ kind: "review", input, review: next.review });
          break;
        case "result":
          showResult(input, next.result);
          break;
        case "ineligible":
          removeSessionItem(storageKey, logger);
          setState({ kind: "editing", input, error: next.reason });
          break;
        case "invalid":
          setState(previous
            ? { kind: "uncertain", input, review: previous }
            : { kind: "editing", input, error: "invalidSelection" });
          break;
      }
    } catch {
      if (mounted.current) {
        setState(previous
          ? { kind: "uncertain", input, review: previous }
          : { kind: "editing", input, error: "unavailable" });
      }
    } finally {
      busy.current = false;
    }
  }

  useEffect(() => {
    mounted.current = true;
    const { inputSchema, initialInput, logger, storageKey } = current.current;
    let restoring = false;
    const saved = getSessionItem(storageKey, logger);
    if (saved) {
      try {
        const savedSchema = z.strictObject({
          input: inputSchema,
          evaluation: uiActionEvaluationSchema,
        });
        const parsed = savedSchema.safeParse(JSON.parse(saved));
        if (parsed.success) {
          const { input, evaluation } = parsed.data;
          const outcome = savedReviewSchema.safeParse(evaluation.outcome);
          if (outcome.success) {
            const review = {
              action: evaluation.action,
              selection: evaluation.selection,
              quoteId: outcome.data.quoteId,
              effects: outcome.data.effects,
            };
            restoring = true;
            void evaluate(input, {
              requestRevision: review.selection.requestRevision,
              quoteId: review.quoteId,
            }, review);
          }
        }
      } catch {
        removeSessionItem(storageKey, logger);
      }
    }
    if (!restoring && initialInput !== undefined) {
      void evaluate(initialInput, { requestRevision: uuidv4() });
    }
    const pageHide = addWindowListener("pagehide", clearSecret);
    const historyChange = addWindowListener("popstate", clearSecret);
    const pageShow = addWindowListener("pageshow", (event) => {
      if (event.persisted) {
        clearSecret();
      }
    });
    return (): void => {
      mounted.current = false;
      secretEpoch.current += 1;
      pageHide();
      historyChange();
      pageShow();
    };
  // Each panel is keyed by its authenticated viewer and bound target.
  // eslint-disable-next-line react-hooks/exhaustive-deps -- Mount restores the saved quote, ordinary renders do not.
  }, []);

  function check(input: T): void {
    if (state.kind !== "editing") {
      return;
    }
    const parsed = current.current.inputSchema.safeParse(input);
    if (parsed.success) {
      void evaluate(parsed.data, { requestRevision: uuidv4() });
    }
  }

  function confirm(): void {
    if (state.kind !== "review" || busy.current) {
      return;
    }
    const { input, review } = state;
    const epoch = secretEpoch.current;
    const { execute } = current.current;
    busy.current = true;
    persist(input, review);
    setState({ kind: "confirming", input, review });
    void (async (): Promise<void> => {
      try {
        const response = await execute(input, {
          requestRevision: review.selection.requestRevision,
          quoteId: review.quoteId,
        });
        if (!mounted.current) {
          return;
        }
        const parsed = response.success && uiActionResultSchema.safeParse(response.data.result);
        const result = parsed && parsed.success
          ? resolveActionResult(review, parsed.data)
          : undefined;
        if (result && response.success) {
          showResult(
            input,
            result,
            result.disposition === "committed" && secretEpoch.current === epoch
              ? response.data.secret
              : undefined,
          );
        } else {
          setState({ kind: "uncertain", input, review });
        }
      } catch {
        if (mounted.current) {
          setState({ kind: "uncertain", input, review });
        }
      } finally {
        busy.current = false;
      }
    })();
  }

  function recover(): void {
    if (state.kind === "uncertain") {
      const { input, review } = state;
      void evaluate(input, {
        requestRevision: review.selection.requestRevision,
        quoteId: review.quoteId,
      }, review);
    }
  }

  function edit(): void {
    if (busy.current || state.kind === "uncertain") {
      return;
    }
    const { logger, storageKey } = current.current;
    removeSessionItem(storageKey, logger);
    clearSecret();
    setState(state.kind === "review"
      ? { kind: "editing", input: state.input }
      : { kind: "editing" });
  }

  return { state, secret, check, confirm, recover, edit, clearSecret };
}
