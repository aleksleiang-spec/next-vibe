import assert from "node:assert/strict";
import { once } from "node:events";
import { test } from "node:test";
import { Worker } from "node:worker_threads";

async function runWorker(entry, workerData) {
  const worker = new Worker(
    new URL(
      `../src/vibe/agent/fetch-url-content/${entry}.worker.ts`,
      import.meta.url,
    ),
    { env: {}, workerData },
  );
  try {
    const [result] = await once(worker, "message");
    return result;
  } finally {
    await worker.terminate();
  }
}

test("the HTML worker resolves source files in Node", async () => {
  const html =
    '<header>Menu</header><main><h1>Article</h1><img src="pic.png" alt="Photo"></main>';
  assert.deepEqual(
    await runWorker("html-conversion", [html, "https://example.test/"]),
    {
      ok: true,
      data: "# Article\n\n![Photo](https://example.test/pic.png)",
    },
  );
});

test("the Scrappey worker projects the response without the request-side imports", async () => {
  const solution = { statusCode: 200, response: "<main>Saved fixture</main>" };
  const raw = JSON.stringify({ solution, unrelatedField: "ignored" });
  assert.deepEqual(await runWorker("scrappey-response", [raw, true]), {
    outcome: "decoded",
    status: { solution: { statusCode: 200 } },
    page: { solution },
  });
});
