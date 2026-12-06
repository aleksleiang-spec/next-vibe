import { z } from "zod";

const httpStatusSchema = z.number().int().min(100).max(599);
const proxyBodyStatusSchema = z.enum(["success", "error", "failed", "failure"]);
const targetNetworkFailureSchema = z.enum(["timeout", "dns", "tls", "reset"]);

export type TargetNetworkFailure = z.infer<typeof targetNetworkFailureSchema>;

/** Use explicit target attribution. Supplier connection failures have their own codes. */
export function targetNetworkFailure(
  error: string | undefined,
): TargetNetworkFailure | undefined {
  if (!error || /\bCODE-(?!0031\b)\d{4}\b|\b(?:proxy|tunnel)\b/i.test(error)) {
    return undefined;
  }
  if (!/\btarget (?:site|host|server|url|connection)\b/i.test(error)) {
    return undefined;
  }
  return networkFailureHint(error);
}

function networkFailureHint(error: string): TargetNetworkFailure | undefined {
  if (/ERR_NAME_NOT_RESOLVED|ENOTFOUND|EAI_AGAIN|\bDNS\b/i.test(error)) {
    return "dns";
  }
  if (/ERR_CERT_|ERR_SSL_|\b(?:TLS|SSL|certificate)\b/i.test(error)) {
    return "tls";
  }
  if (/ERR_CONNECTION_RESET|ECONNRESET|connection reset/i.test(error)) {
    return "reset";
  }
  if (
    /ERR_(?:CONNECTION_)?TIMED_OUT|ETIMEDOUT|timed? out|timeout/i.test(error)
  ) {
    return "timeout";
  }
  return undefined;
}

/** Retain network clues from a supplier error without recording its text. */
export function describeSupplierError(error: string): {
  form: "code-only" | "text";
  networkHint: TargetNetworkFailure | null;
  mentionsProxy: boolean;
  reportsInvalidCommand: boolean;
} {
  return {
    form: /^\s*CODE-\d{4}\s*$/i.test(error) ? "code-only" : "text",
    networkHint: networkFailureHint(error) ?? null,
    mentionsProxy: /\b(?:proxy|tunnel)\b/i.test(error),
    reportsInvalidCommand:
      /\b(?:invalid|unsupported|unknown|missing) (?:cmd|command)\b/i.test(
        error,
      ),
  };
}

// Extract status evidence even when the HTTP status and body disagree.
const proxyStatusSchema = z.object({
  data: proxyBodyStatusSchema.optional().catch(undefined),
  status: proxyBodyStatusSchema.optional().catch(undefined),
  session: z.uuid().optional().catch(undefined),
  error: z.string().max(512).optional().catch(undefined),
  timeElapsed: z.number().nonnegative().optional().catch(undefined),
  solution: z
    .object({
      statusCode: httpStatusSchema.optional().catch(undefined),
      verified: z.boolean().optional().catch(undefined),
      currentUrl: z.string().max(8192).optional().catch(undefined),
    })
    .optional()
    .catch(undefined),
});

const proxyPageSchema = z.object({
  solution: z.object({
    response: z.string().min(1),
    currentUrl: z.string().min(1).optional().catch(undefined),
    statusCode: httpStatusSchema,
  }),
});

export const scrappeyEnvelopeSchema = z.object({
  outcome: z.enum(["decoded", "invalid-json"]),
  status: proxyStatusSchema.optional(),
  page: proxyPageSchema.optional(),
  pageIssues: z.array(z.string()).optional(),
  invalidTargetStatusShape: z
    .enum([
      "missing",
      "numeric-string",
      "other-string",
      "number-outside-schema",
      "other-type",
    ])
    .optional(),
});

export type ScrappeyEnvelope = z.infer<typeof scrappeyEnvelopeSchema>;

function statusShape(
  issue: z.core.$ZodIssue,
): ScrappeyEnvelope["invalidTargetStatusShape"] {
  const { input } = issue;
  switch (typeof input) {
    case "undefined":
      return "missing";
    case "string":
      return /^[1-5][0-9]{2}$/.test(input) ? "numeric-string" : "other-string";
    case "number":
      return "number-outside-schema";
    default:
      return "other-type";
  }
}

/** Project the supplier response before any part of it can reach diagnostics. */
export function parseScrappeyBody(
  raw: string,
  upstreamOk: boolean,
): ScrappeyEnvelope {
  try {
    const body = JSON.parse(raw);
    const status = proxyStatusSchema.safeParse(body).data;
    if (!upstreamOk) {
      return { outcome: "decoded", status };
    }
    const parsed = proxyPageSchema.safeParse(body, { reportInput: true });
    if (parsed.success) {
      return { outcome: "decoded", status, page: parsed.data };
    }
    const issue = parsed.error.issues.find(
      ({ path }) => path.join(".") === "solution.statusCode",
    );
    return {
      outcome: "decoded",
      status,
      pageIssues: parsed.error.issues.map(
        ({ path }) => path.join(".") || "envelope",
      ),
      invalidTargetStatusShape: issue ? statusShape(issue) : undefined,
    };
  } catch {
    return { outcome: "invalid-json" };
  }
}
