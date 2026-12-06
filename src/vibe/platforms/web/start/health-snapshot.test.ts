import { expect, it } from "bun:test";
import { mkdtemp, readFile, readdir, rmdir, unlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { writeHealthSnapshot } from "./health-snapshot";

it("publishes complete watchdog snapshots at the supervisor's path", async () => {
  const dir = await mkdtemp(join(tmpdir(), "vibe-health-test-"));
  const path = join(dir, "snapshot.json");
  try {
    const first = JSON.stringify({ uptime: 1 });
    const second = JSON.stringify({ uptime: 61 });
    await writeHealthSnapshot(path, first);
    expect(await readFile(path, "utf-8")).toBe(first);
    await writeHealthSnapshot(path, second);
    expect(await readFile(path, "utf-8")).toBe(second);
    expect(await readdir(dir)).toEqual(["snapshot.json"]);
  } finally {
    for (const name of await readdir(dir)) {
      await unlink(join(dir, name));
    }
    await rmdir(dir);
  }
});
