/**
 * A browser can lose its HTTP and WebSocket connections together while
 * navigator.onLine stays true. Keep a bounded history in this page so the
 * closest independent observation survives later traffic and retry reports.
 */
const NEARBY_FAILURE_MS = 10_000;
const TRANSPORT_SAMPLE_LIMIT = 8;

type Transport = "http" | "websocket";
interface Failure {
  requestId: string;
  at: number;
}
const failures: Record<Transport, Failure[]> = { http: [], websocket: [] };

interface EdgeResponse {
  at: number;
  requestId: string;
  edgeRequestId: string | null;
  node: string;
  status: number;
}

const edgeResponses: EdgeResponse[] = [];

function recordSample<T extends Failure>(samples: T[], sample: T): void {
  const previous = samples.findIndex(
    ({ requestId }) => requestId === sample.requestId,
  );
  if (previous >= 0) {
    samples.splice(previous, 1);
  }
  samples.push(sample);
  if (samples.length > TRANSPORT_SAMPLE_LIMIT) {
    samples.shift();
  }
}

function nearestSample<T extends Failure>(
  samples: readonly T[],
  at: number,
  excludeRequestId?: string,
): T | undefined {
  let nearest: T | undefined;
  let nearestDistance = NEARBY_FAILURE_MS;
  for (const sample of samples) {
    const distance = Math.abs(sample.at - at);
    if (sample.requestId !== excludeRequestId && distance <= nearestDistance) {
      nearest = sample;
      nearestDistance = distance;
    }
  }
  return nearest;
}

export function recordBrowserEdgeResponse(response: EdgeResponse): void {
  recordSample(edgeResponses, response);
}

function nearbyBrowserEdgeResponse(
  at: number,
  excludeRequestId?: string,
): (Omit<EdgeResponse, "at"> & { offsetMs: number }) | undefined {
  const response = nearestSample(edgeResponses, at, excludeRequestId);
  if (!response) {
    return undefined;
  }
  const { at: responseAt, ...details } = response;
  return { ...details, offsetMs: responseAt - at };
}

export function browserTransportComparison(
  transport: Transport,
  at: number,
  excludeRequestId?: string,
): (
  Partial<NonNullable<ReturnType<typeof nearbyBrowserTransportFailure>>> & {
    edgeResponse?: NonNullable<ReturnType<typeof nearbyBrowserEdgeResponse>>;
  }
) | undefined {
  const failure = nearbyBrowserTransportFailure(transport, at, excludeRequestId);
  const edgeResponse = nearbyBrowserEdgeResponse(at, excludeRequestId);
  if (!edgeResponse) {
    return failure;
  }
  return { ...failure, edgeResponse };
}

interface ApplicationScriptFailure {
  [key: string]: string | number | null;
  resource: string | null;
  edgeRequestId: string | null;
  responseStatus: number | null;
  timingPhase: string | null;
}

let latestApplicationScriptFailure:
  | { at: number; evidence: ApplicationScriptFailure }
  | undefined;

export function recordApplicationScriptFailure(
  evidence: ApplicationScriptFailure,
  at: number,
): void {
  latestApplicationScriptFailure = { at, evidence };
}

export function recordBrowserTransportFailure(
  transport: Transport,
  requestId: string,
  at: number,
): void {
  recordSample(failures[transport], { requestId, at });
}

export function nearbyBrowserTransportFailure(
  transport: Transport,
  at: number,
  excludeRequestId?: string,
): { transport: Transport; requestId: string; offsetMs: number } | undefined {
  const failure = nearestSample(failures[transport], at, excludeRequestId);
  return failure
    ? { transport, requestId: failure.requestId, offsetMs: failure.at - at }
    : undefined;
}

export function routeRenderTransportEvidence(at: number): {
  script: (ApplicationScriptFailure & { offsetMs: number }) | null;
  http: NonNullable<ReturnType<typeof nearbyBrowserTransportFailure>> | null;
  websocket: NonNullable<ReturnType<typeof nearbyBrowserTransportFailure>> | null;
} {
  const failure = latestApplicationScriptFailure;
  const offsetMs = failure ? failure.at - at : 0;
  return {
    script:
      failure && Math.abs(offsetMs) <= NEARBY_FAILURE_MS
        ? { ...failure.evidence, offsetMs }
        : null,
    http: nearbyBrowserTransportFailure("http", at) ?? null,
    websocket: nearbyBrowserTransportFailure("websocket", at) ?? null,
  };
}
