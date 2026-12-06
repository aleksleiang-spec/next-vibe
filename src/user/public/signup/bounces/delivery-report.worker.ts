import { parentPort } from "node:worker_threads";

import {
  type DeliveryReport,
  parseDeliveryReport,
} from "./delivery-report";

export type DeliveryReportWorkerResponse =
  | { report: DeliveryReport | null }
  | { errorType: string };

parentPort?.on("message", async (raw: Uint8Array) => {
  let response: DeliveryReportWorkerResponse;
  try {
    response = { report: await parseDeliveryReport(Buffer.from(raw)) };
  } catch (error) {
    // The parser error can contain message content. Keep only the class.
    response = { errorType: error instanceof Error ? error.name : "Error" };
  }
  // oxlint-disable-next-line unicorn/require-post-message-target-origin -- This is a node:worker_threads MessagePort.
  parentPort?.postMessage(response);
});
