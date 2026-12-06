import { describe, expect, it } from "bun:test";

import {
  observeApplicationScriptFailure,
  recordApplicationScriptElementLoad,
  recordApplicationScriptPolicyBlock,
} from "./browser-script-load";

const origin = "https://app.example.test";
const asset = `${origin}/_next/static/chunks/193-ae3bce8b416fcc9b.js`;

function makeScript(src: string): {
  src: string;
  type: "module";
  crossOrigin: "anonymous";
  integrity: string;
  isConnected: boolean;
} {
  return {
    src,
    type: "module",
    crossOrigin: "anonymous",
    integrity: "sha256-private-value",
    isConnected: true,
  };
}

describe("application script load lifecycle", () => {
  it("matches the same request URL and distinguishes a different element from the failed one", () => {
    const src = `${asset}?dpl=secret-1`;
    const failed = makeScript(src);
    const sample = observeApplicationScriptFailure(failed, origin, 100, true);
    const anotherSample = observeApplicationScriptFailure(makeScript(src), origin, 101, true);
    recordApplicationScriptElementLoad(makeScript(`${asset}?dpl=secret-2`), origin, 103);
    recordApplicationScriptElementLoad(makeScript(`${src}#private`), origin, 104);
    recordApplicationScriptElementLoad(failed, origin, 106);
    failed.src = `${asset}?dpl=secret-3`;
    failed.isConnected = false;
    const lifecycle = sample?.();
    expect(lifecycle).toMatchObject({
      kind: "module",
      cors: "anonymous",
      integrityPresent: true,
      connectedAtReport: false,
      sourceChangedAtReport: true,
      loadCaptureAvailable: true,
      elementLoad: { element: "failed-element", offsetMs: 6 },
    });
    expect(anotherSample?.()?.elementLoad).toEqual({ element: "another-element", offsetMs: 3 });
    expect(JSON.stringify(lifecycle)).not.toMatch(/secret|sha256|app\.example/);
  });

  it("joins enforcing CSP by exact same-origin URL and within the failure window", () => {
    const src = `${asset}?dpl=private`;
    const otherSrc = `${asset}?dpl=different`;
    const event = {
      isTrusted: true,
      disposition: "enforce",
      effectiveDirective: "script-src-elem",
      blockedURI: src,
    } as const;
    recordApplicationScriptPolicyBlock(event, origin, 11_995);
    const policy = observeApplicationScriptFailure(makeScript(src), origin, 12_000, false)?.();
    expect(policy?.enforcingPolicy).toEqual({ directive: "script-src-elem", offsetMs: -5 });
    expect(policy?.loadCaptureAvailable).toBe(false);
    const sample = observeApplicationScriptFailure(makeScript(otherSrc), origin, 12_000, true);
    recordApplicationScriptPolicyBlock(
      { ...event, blockedURI: otherSrc, disposition: "report" },
      origin,
      12_010,
    );
    recordApplicationScriptPolicyBlock(
      { ...event, blockedURI: otherSrc, isTrusted: false },
      origin,
      12_012,
    );
    recordApplicationScriptPolicyBlock({ ...event, blockedURI: otherSrc }, origin, 14_010);
    expect(sample?.()?.enforcingPolicy).toBeNull();
    expect(
      observeApplicationScriptFailure(
        makeScript(asset.replace(origin, "https://foreign.example.test")),
        origin,
        12_000,
        false,
      ),
    ).toBeNull();
  });
});
