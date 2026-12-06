/**
 * Records one outcome row per /v1 inference request.
 *
 * The route wraps the handler in withV1Outcome(). The shared execution path
 * (shared/execution.ts) finds the same tracker through the Request and adds
 * what only it knows: resolved model + provider, first token, billed credits,
 * upstream retries and the exact failure class. A streaming response defers
 * the write to the end of its body; every other response is written as soon
 * as the handler returns.
 *
 * The insert runs fire-and-forget after the response is ready: it never
 * delays or fails the API call. Insert errors are logged.
 */

import "server-only";

import type { StreamingResponse } from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import type { EndpointLogger } from "next-vibe/logger/types";
import { z } from "zod";

import { ProviderCapAlertRepository } from "@/analytics/api-reliability/provider-cap-alert/repository";
import { ApiKeyAuth } from "@/api-keys/auth";

import type { UpstreamRateLimit } from "../shared/errors";
import type { V1OutcomeEndpoint, V1OutcomeStatus } from "./constants";
import { v1RequestOutcomes } from "./db";

const CODE_PATTERN = /^[A-Za-z0-9_.:-]{1,64}$/;
const MAX_MODEL_LENGTH = 128;

/** Error code or type of an OpenAI or Anthropic error envelope. */
const errorEnvelopeSchema = z.object({
  error: z.object({
    code: z.string().nullable().optional(),
    type: z.string().optional(),
  }),
});

export interface V1OutcomeVerdict {
  status: V1OutcomeStatus;
  errorClass: string | null;
  errorCode: string | null;
  httpStatus: number;
}

export interface V1OutcomeStart {
  endpoint: V1OutcomeEndpoint;
  stream: boolean;
  /** model string as the client sent it (until resolution replaces it) */
  requestedModel: string | undefined;
  request: Request | undefined;
  user: JwtPayloadType;
  logger: EndpointLogger;
}

function safeCode(value: string | null | undefined): string | null {
  return value && CODE_PATTERN.test(value) ? value : null;
}

/** Status + class for a response nothing in the pipeline classified. */
export function classifyHttpStatus(
  httpStatus: number,
): Pick<V1OutcomeVerdict, "status" | "errorClass"> {
  if (httpStatus < 400) {
    return { status: "ok", errorClass: null };
  }
  if (httpStatus === 429) {
    return { status: "rate_limited", errorClass: "key_rate_limit" };
  }
  if (httpStatus >= 500) {
    return { status: "server_error", errorClass: "server" };
  }
  const errorClass =
    httpStatus === 401
      ? "auth"
      : httpStatus === 402
        ? "payment"
        : httpStatus === 403
          ? "permission"
          : httpStatus === 404
            ? "not_found"
            : "invalid_request";
  return { status: "client_error", errorClass };
}

/** Verdict for an upstream 429: our provider key's cap vs a per-caller limit. */
export function rateLimitVerdict(
  rateLimit: UpstreamRateLimit,
  httpStatus: number,
): V1OutcomeVerdict {
  return rateLimit.providerBudgetExhausted
    ? {
        status: "provider_budget",
        errorClass: "provider_budget",
        errorCode: "model_overloaded",
        httpStatus,
      }
    : {
        status: "rate_limited",
        errorClass: "upstream_rate_limit",
        errorCode: "rate_limit_exceeded",
        httpStatus,
      };
}

export class V1Outcome {
  private readonly startedAt = Date.now();
  private firstTokenAt: number | undefined;
  private model: string | null;
  private apiProvider: string | null = null;
  private retries = 0;
  private credits = 0;
  private verdict: V1OutcomeVerdict | undefined;
  private deferred = false;
  private written = false;

  constructor(private readonly start: V1OutcomeStart) {
    this.model = start.requestedModel
      ? start.requestedModel.slice(0, MAX_MODEL_LENGTH)
      : null;
  }

  setModel(modelId: string, apiProvider: string): void {
    this.model = modelId;
    this.apiProvider = apiProvider;
  }

  markFirstToken(): void {
    this.firstTokenAt ??= Date.now();
  }

  addBilling(credits: number, retries: number): void {
    this.credits += credits;
    this.retries += Math.max(0, retries);
  }

  /** The first explicit verdict wins; HTTP status is only the fallback. */
  settle(verdict: V1OutcomeVerdict): void {
    this.verdict ??= verdict;
  }

  /** The response is a stream: write when it ends (finishStream). */
  defer(): void {
    this.deferred = true;
  }

  get isDeferred(): boolean {
    return this.deferred;
  }

  /** End of a deferred stream. */
  finishStream(verdict: V1OutcomeVerdict): void {
    this.settle(verdict);
    this.write(undefined);
  }

  /** End of a non-streaming (or never-started streaming) response. */
  finishResponse(response: Response | undefined): void {
    const httpStatus = response?.status ?? 500;
    if (this.verdict === undefined) {
      this.verdict = {
        ...classifyHttpStatus(httpStatus),
        errorCode: null,
        httpStatus,
      };
    }
    // Clone now, before the framework consumes the body; read it later.
    const errorBody =
      httpStatus >= 400 && this.verdict.errorCode === null && response
        ? response.clone()
        : undefined;
    this.write(errorBody);
  }

  private write(errorBody: Response | undefined): void {
    if (this.written || this.verdict === undefined) {
      return;
    }
    this.written = true;
    const verdict = this.verdict;
    const endedAt = Date.now();
    const row = {
      endpoint: this.start.endpoint,
      model: this.model,
      apiProvider: this.apiProvider,
      stream: this.start.stream,
      status: verdict.status,
      errorClass: safeCode(verdict.errorClass),
      httpStatus: verdict.httpStatus,
      firstTokenMs:
        this.firstTokenAt === undefined
          ? null
          : this.firstTokenAt - this.startedAt,
      totalMs: endedAt - this.startedAt,
      retries: this.retries,
      creditsBilled: this.credits,
    };
    void this.persist(row, verdict.errorCode, errorBody);
  }

  private async persist(
    row: Omit<
      typeof v1RequestOutcomes.$inferInsert,
      "apiKeyId" | "userId" | "errorCode"
    >,
    errorCode: string | null,
    errorBody: Response | undefined,
  ): Promise<void> {
    const { request, user, logger } = this.start;
    try {
      const code = errorCode ?? (await readErrorCode(errorBody));
      // Cached per Request by the gate: no second key lookup.
      const resolution = request
        ? await ApiKeyAuth.keyForRequest(request, logger)
        : undefined;
      const key = resolution?.status === "ok" ? resolution.key : undefined;
      await db.insert(v1RequestOutcomes).values({
        ...row,
        errorCode: safeCode(code),
        apiKeyId: key?.id ?? null,
        userId: key?.userId ?? (user.isPublic ? null : user.id),
      });
    } catch (error) {
      logger.error("[v1] Failed to record request outcome", parseError(error), {
        endpoint: row.endpoint,
        status: row.status,
      });
    }
    if (row.status === "provider_budget" && row.apiProvider) {
      await ProviderCapAlertRepository.notifyExhausted(row.apiProvider, logger);
    }
  }
}

async function readErrorCode(
  body: Response | undefined,
): Promise<string | null> {
  if (!body) {
    return null;
  }
  try {
    const parsed = errorEnvelopeSchema.safeParse(await body.json());
    if (!parsed.success) {
      return null;
    }
    return parsed.data.error.code ?? parsed.data.error.type ?? null;
  } catch {
    // Not a JSON error envelope: keep the row without a code.
    return null;
  }
}

const outcomes = new WeakMap<Request, V1Outcome>();

/** The tracker of this request, when the route wrapped it. */
export function v1OutcomeFor(
  request: Request | undefined,
): V1Outcome | undefined {
  return request ? outcomes.get(request) : undefined;
}

/**
 * Runs one /v1 inference handler and records its outcome: right away for a
 * plain response, at the end of the body for a stream.
 */
export async function withV1Outcome(
  start: V1OutcomeStart,
  run: () => Promise<StreamingResponse>,
): Promise<StreamingResponse> {
  const outcome = new V1Outcome(start);
  if (start.request) {
    outcomes.set(start.request, outcome);
  }
  let result: StreamingResponse | undefined;
  try {
    result = await run();
    return result;
  } finally {
    if (!outcome.isDeferred) {
      outcome.finishResponse(result?.response);
    }
  }
}
