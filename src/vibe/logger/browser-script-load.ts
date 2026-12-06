import { isApplicationBundlePath } from "./resource-diagnostics";

const MAX_SAMPLES = 8;
const POLICY_WINDOW_MS = 2_000;

type Script = Pick<
  HTMLScriptElement,
  "src" | "type" | "crossOrigin" | "integrity" | "isConnected"
>;
type PolicyDirective = "script-src" | "script-src-elem";
type PolicyBlock = { source: string; at: number; directive: PolicyDirective };
type ElementLoad = "failed-element" | "another-element";
type ScriptFailure = {
  script: Script;
  source: string;
  load: { element: ElementLoad; at: number } | null;
};

const policyBlocks: PolicyBlock[] = [];
const pendingFailures = new Set<ScriptFailure>();

function applicationScriptSource(raw: string, origin: string): string | null {
  try {
    const url = new URL(raw);
    if (
      url.origin === origin &&
      isApplicationBundlePath(url.pathname) &&
      !url.username &&
      !url.password
    ) {
      url.hash = "";
      return url.href;
    }
  } catch {
    return null;
  }
  return null;
}

export function recordApplicationScriptPolicyBlock(
  event: Pick<
    SecurityPolicyViolationEvent,
    "isTrusted" | "blockedURI" | "disposition" | "effectiveDirective"
  >,
  origin: string,
  at: number,
): void {
  const directive = event.effectiveDirective;
  if (
    !event.isTrusted ||
    event.disposition !== "enforce" ||
    (directive !== "script-src" && directive !== "script-src-elem")
  ) {
    return;
  }
  const source = applicationScriptSource(event.blockedURI, origin);
  if (source !== null) {
    policyBlocks.push({ source, at, directive });
    if (policyBlocks.length > MAX_SAMPLES) {
      policyBlocks.shift();
    }
  }
}

/** Called from the trusted document capture listener on an actual script load. */
export function recordApplicationScriptElementLoad(
  script: Script,
  origin: string,
  at: number,
): void {
  if (pendingFailures.size === 0) {
    return;
  }
  const source = applicationScriptSource(script.src, origin);
  for (const pending of pendingFailures) {
    if (
      pending.source === source &&
      pending.load?.element !== "failed-element"
    ) {
      pending.load ??= { element: "another-element", at };
      if (pending.script === script) {
        pending.load = { element: "failed-element", at };
      }
    }
  }
}

type ScriptLoadLifecycle = {
  kind: "module" | "classic";
  cors: "unset" | "anonymous" | "use-credentials";
  integrityPresent: boolean;
  connectedAtReport: boolean;
  sourceChangedAtReport: boolean;
  loadCaptureAvailable: boolean;
  elementLoad: { element: ElementLoad; offsetMs: number } | null;
  enforcingPolicy: { directive: PolicyDirective; offsetMs: number } | null;
};

/** Keep full URL equality local. Report only fixed attributes and event offsets. */
export function observeApplicationScriptFailure(
  script: Script,
  origin: string,
  failedAt: number,
  watchForLoad: boolean,
): (() => ScriptLoadLifecycle) | null {
  const originalSrc = script.src;
  const source = applicationScriptSource(originalSrc, origin);
  if (source === null) {
    return null;
  }
  const kind = script.type.toLowerCase() === "module" ? "module" : "classic";
  const cors =
    script.crossOrigin === null
      ? "unset"
      : script.crossOrigin === "use-credentials"
        ? "use-credentials"
        : "anonymous";
  const integrityPresent = script.integrity.length > 0;
  const loadCaptureAvailable =
    watchForLoad && pendingFailures.size < MAX_SAMPLES;
  const pending: ScriptFailure = { script, source, load: null };
  if (loadCaptureAvailable) {
    pendingFailures.add(pending);
  }
  return () => {
    pendingFailures.delete(pending);
    const policy = policyBlocks.findLast(
      (event) =>
        event.source === source &&
        Math.abs(event.at - failedAt) <= POLICY_WINDOW_MS,
    );
    return {
      kind,
      cors,
      integrityPresent,
      connectedAtReport: script.isConnected,
      sourceChangedAtReport: script.src !== originalSrc,
      loadCaptureAvailable,
      elementLoad: pending.load
        ? {
            element: pending.load.element,
            offsetMs: Math.round(pending.load.at - failedAt),
          }
        : null,
      enforcingPolicy: policy
        ? {
            directive: policy.directive,
            offsetMs: Math.round(policy.at - failedAt),
          }
        : null,
    };
  };
}
