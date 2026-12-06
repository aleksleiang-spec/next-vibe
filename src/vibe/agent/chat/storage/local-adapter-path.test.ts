import fs from "node:fs/promises";

import { afterAll, beforeAll, expect, mock, test } from "bun:test";

const fixtureEnv = { CHAT_STORAGE_TYPE: "filesystem", CHAT_STORAGE_PATH: "" };
void mock.module("../../env", () => ({ agentEnv: fixtureEnv }));

const ownThread = "0b6f2f4e-2f53-4c39-9b1d-6f0f6c1f0a01";
const otherThread = "7c1d9a52-8e7b-4f0e-a4c2-3d5b9e2f7b02";

let otherFilename: string;
let otherFileId: string;

beforeAll(async () => {
  fixtureEnv.CHAT_STORAGE_PATH = await fs.mkdtemp(".tmp/local-adapter-path-");
  const { LocalStorageAdapter } = await import("./local-adapter");
  const storage = new LocalStorageAdapter();
  await storage.uploadFile(Buffer.from("mine"), {
    threadId: ownThread,
    filename: "mine.png",
    mimeType: "image/png",
  });
  const other = await storage.uploadFile(Buffer.from("secret"), {
    threadId: otherThread,
    filename: "secret.png",
    mimeType: "image/png",
  });
  otherFilename = other.metadata.filename;
  otherFileId = other.fileId;
});

afterAll(async () => {
  await fs.rm(fixtureEnv.CHAT_STORAGE_PATH, { recursive: true, force: true });
});

test("reads a file of the addressed thread", async () => {
  const { LocalStorageAdapter } = await import("./local-adapter");
  const storage = new LocalStorageAdapter();
  expect(await storage.getFileSize(otherThread, otherFilename)).toBe(6);
  const file = await storage.readFileContent(otherThread, otherFilename);
  expect(file?.length).toBe(6);
});

test("a filename never reaches into another thread's folder", async () => {
  const { LocalStorageAdapter } = await import("./local-adapter");
  const storage = new LocalStorageAdapter();
  for (const filename of [
    `../${otherThread}/${otherFilename}`,
    `..\\${otherThread}\\${otherFilename}`,
    `sub/../../${otherThread}/${otherFilename}`,
    "..",
    ".",
  ]) {
    expect(await storage.getFileSize(ownThread, filename)).toBeNull();
    expect(await storage.readFileContent(ownThread, filename)).toBeNull();
  }
  expect(
    await storage.getFileSize(`${ownThread}/..`, `${otherThread}`),
  ).toBeNull();
});

test("isSinglePathSegment accepts plain names only", async () => {
  const { isSinglePathSegment } = await import("./local-adapter");
  expect(isSinglePathSegment("a1b2.png")).toBe(true);
  expect(isSinglePathSegment("remote-x (1).png")).toBe(true);
  expect(isSinglePathSegment("a/b")).toBe(false);
  expect(isSinglePathSegment("a\\b")).toBe(false);
  expect(isSinglePathSegment("a\0b")).toBe(false);
  expect(isSinglePathSegment("..")).toBe(false);
  expect(isSinglePathSegment("")).toBe(false);
});

test("metadata, byte reads, listings, and parseStorageUrl refuse traversal segments", async () => {
  const { LocalStorageAdapter } = await import("./local-adapter");
  const { parseStorageUrl } = await import("./url-utils");
  const storage = new LocalStorageAdapter();

  expect(
    await storage.getFileMetadata(
      `../../${otherThread}/.metadata/${otherFileId}`,
      ownThread,
    ),
  ).toBeNull();
  expect(
    await storage.readFileBytes(
      `../../${otherThread}/.metadata/${otherFileId}`,
      ownThread,
    ),
  ).toBeNull();
  expect(await storage.readFileBytes(otherFileId, `../${otherThread}`)).toBeNull();
  expect(await storage.listFilesByThread(`../${otherThread}`)).toEqual([]);
  expect(
    parseStorageUrl("/api/en-US/vibe/agent/chat/threads/files/../secret.txt"),
  ).toBeNull();
  expect(
    parseStorageUrl(
      `/api/en-US/vibe/agent/chat/threads/files/${otherThread}/${otherFileId}.png`,
    ),
  ).toEqual({ threadId: otherThread, fileId: otherFileId });
});
