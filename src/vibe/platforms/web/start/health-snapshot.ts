import { mkdir, rename, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

/** Publish a complete snapshot for the supervisor. Calls are serialized by the writer. */
export async function writeHealthSnapshot(
  path: string,
  snapshot: string,
): Promise<void> {
  const pendingPath = `${path}.${process.pid}.next`;
  await mkdir(dirname(path), { recursive: true });
  await writeFile(pendingPath, snapshot, "utf-8");
  await rename(pendingPath, path);
}
