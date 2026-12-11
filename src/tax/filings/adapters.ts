import "server-only";

import { createHash } from "node:crypto";

import { FilingMode } from "./enum";

interface FilingEnvelope {
  companyId: string;
  filingId: string;
  artifactSha256: string;
}

export interface ManualFilingAdapter {
  mode: typeof FilingMode.MANUAL;
  exportOriginal(artifact: {
    contents: string;
    mimeType: string;
    filename: string;
  }): {
    contents: string;
    mimeType: string;
    filename: string;
  };
}

export interface SandboxFilingAdapter {
  mode: typeof FilingMode.SANDBOX;
  simulate(envelope: FilingEnvelope): { reference: string };
}

export const manualFilingAdapter: ManualFilingAdapter = {
  mode: FilingMode.MANUAL,
  exportOriginal: (artifact) => artifact,
};

export const sandboxFilingAdapter: SandboxFilingAdapter = {
  mode: FilingMode.SANDBOX,
  simulate: ({ companyId, filingId, artifactSha256 }) => ({
    reference: `sandbox-${createHash("sha256")
      .update(JSON.stringify([companyId, filingId, artifactSha256]))
      .digest("hex")}`,
  }),
};
