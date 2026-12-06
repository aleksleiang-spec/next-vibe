import "server-only";

import { join } from "node:path";
import { Worker } from "node:worker_threads";

import { RunningTaskRegistry } from "next-vibe/tasks/watchdog/registry";

import { getSrcDir } from "@/env/paths";

import type { DeliveryReport } from "./delivery-report";
import type { DeliveryReportWorkerResponse } from "./delivery-report.worker";

/** Reuse one parser thread for a scan. The IMAP visitor delivers mail serially. */
export class DeliveryReportParser {
  private worker: Worker | undefined;

  async parse(raw: Buffer): Promise<DeliveryReport | null> {
    const endPhase = RunningTaskRegistry.beginPhase(
      "signup-bounce:delivery-report-worker",
    );
    try {
      const worker = (this.worker ??= this.startWorker());
      return await new Promise<DeliveryReport | null>((resolve, reject) => {
        const detach = (): void => {
          worker.off("message", onMessage);
          worker.off("error", onError);
          worker.off("exit", onExit);
        };
        const onMessage = (response: DeliveryReportWorkerResponse): void => {
          detach();
          if ("report" in response) {
            resolve(response.report);
          } else {
            const error = new Error("Delivery report parser failed");
            error.name = response.errorType;
            reject(error);
          }
        };
        const onError = (error: Error): void => {
          detach();
          reject(error);
        };
        const onExit = (): void => {
          const error = new Error("Delivery report parser worker exited");
          error.name = "DeliveryReportWorkerExit";
          onError(error);
        };
        worker.once("message", onMessage);
        worker.once("error", onError);
        worker.once("exit", onExit);
        try {
          // oxlint-disable-next-line unicorn/require-post-message-target-origin -- This is a node:worker_threads Worker.
          worker.postMessage(raw);
        } catch (error) {
          detach();
          reject(error);
        }
      });
    } finally {
      endPhase();
    }
  }

  private startWorker(): Worker {
    const worker = new Worker(
      join(getSrcDir(), "user/public/signup/bounces/delivery-report.worker.ts"),
      { env: {} },
    );
    const clear = (): void => {
      if (this.worker === worker) {
        this.worker = undefined;
      }
    };
    worker.once("error", clear);
    worker.once("exit", clear);
    return worker;
  }

  async close(): Promise<void> {
    const worker = this.worker;
    this.worker = undefined;
    await worker?.terminate();
  }
}
