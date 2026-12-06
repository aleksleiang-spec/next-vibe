/**
 * Cortex platform templates: delete and move agree with list/read.
 *
 * Memory scaffolds (/memories/identity/role.md, ...), document templates and
 * default document dirs have no cortex_nodes row until the user writes them;
 * list/read/tree overlay them. Delete and move used to look only at rows, so a
 * template the user could list and read answered 404 on delete and move
 * (prod report 2026-12-04). These tests run against a disposable user.
 *
 * Test descriptions are for developers, not end users.
 */

import "server-only";

import { ErrorResponseTypes } from "next-vibe/core/route/response.schema";
import type { JwtPrivatePayloadType } from "next-vibe/identity/auth/types";
import { sendTestRequest } from "next-vibe/tooling/testing/testing-suite/send-test-request";
import {
  createTestUser,
  deleteTestUser,
} from "next-vibe/tooling/testing/testing-suite/test-users";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import listEndpoint from "../list/definition";
import moveEndpoint from "../move/definition";
import readEndpoint from "../read/definition";
import deleteEndpoint from "./definition";

const TEST_TIMEOUT = 60_000;

describe("Cortex templates — delete/move consistency", () => {
  let user: JwtPrivatePayloadType | undefined;

  beforeAll(async () => {
    const account = await createTestUser(
      `cortex-template-${Date.now()}@example.com`,
    );
    expect(account.success, account.message).toBe(true);
    if (account.success) {
      user = account.data.user;
    }
  }, TEST_TIMEOUT);

  afterAll(async () => {
    if (user) {
      await deleteTestUser(user.id);
    }
  }, TEST_TIMEOUT);

  async function listNames(path: string): Promise<string[]> {
    const res = await sendTestRequest({
      toolExecutionContext: undefined,
      endpoint: listEndpoint.GET,
      data: { path },
      user: user!,
    });
    expect(res.success, `list ${path}: ${res.message}`).toBe(true);
    return res.success ? res.data.entries.map((e) => e.entryPath) : [];
  }

  async function readStatus(path: string): Promise<number | true> {
    const res = await sendTestRequest({
      toolExecutionContext: undefined,
      endpoint: readEndpoint.GET,
      data: { path },
      user: user!,
    });
    return res.success ? true : res.errorType.errorCode;
  }

  it(
    "moves a template into a subfolder, then deletes it there",
    async () => {
      const from = "/memories/identity/role.md";
      const to = "/memories/work/role.md";
      expect(await listNames("/memories/identity")).toContain(from);
      expect(await readStatus(from)).toBe(true);

      const move = await sendTestRequest({
        toolExecutionContext: undefined,
        endpoint: moveEndpoint.POST,
        data: { from, to },
        user: user!,
      });
      expect(move.success, `move: ${move.message}`).toBe(true);

      // Source is gone everywhere, destination carries the template content.
      expect(await listNames("/memories/identity")).not.toContain(from);
      expect(await readStatus(from)).toBe(
        ErrorResponseTypes.NOT_FOUND.errorCode,
      );
      expect(await readStatus(to)).toBe(true);

      const del = await sendTestRequest({
        toolExecutionContext: undefined,
        endpoint: deleteEndpoint.DELETE,
        data: { path: to, recursive: false },
        user: user!,
      });
      expect(del.success, `delete: ${del.message}`).toBe(true);
      expect(await readStatus(to)).toBe(ErrorResponseTypes.NOT_FOUND.errorCode);
      // The template does not come back at its old path either.
      expect(await readStatus(from)).toBe(
        ErrorResponseTypes.NOT_FOUND.errorCode,
      );
    },
    TEST_TIMEOUT,
  );

  it(
    "deletes a template file in place",
    async () => {
      const path = "/memories/expertise/tools.md";
      expect(await readStatus(path)).toBe(true);
      const del = await sendTestRequest({
        toolExecutionContext: undefined,
        endpoint: deleteEndpoint.DELETE,
        data: { path, recursive: false },
        user: user!,
      });
      expect(del.success, `delete: ${del.message}`).toBe(true);
      expect(await readStatus(path)).toBe(
        ErrorResponseTypes.NOT_FOUND.errorCode,
      );
      expect(await listNames("/memories/expertise")).not.toContain(path);
    },
    TEST_TIMEOUT,
  );

  it(
    "deletes a template folder recursively and refuses it without recursive",
    async () => {
      const dir = "/memories/life";
      expect(await listNames("/memories")).toContain(dir);

      const plain = await sendTestRequest({
        toolExecutionContext: undefined,
        endpoint: deleteEndpoint.DELETE,
        data: { path: dir, recursive: false },
        user: user!,
      });
      expect(plain.success).toBe(false);
      if (!plain.success) {
        expect(plain.errorType.errorCode).toBe(
          ErrorResponseTypes.VALIDATION_ERROR.errorCode,
        );
      }

      const del = await sendTestRequest({
        toolExecutionContext: undefined,
        endpoint: deleteEndpoint.DELETE,
        data: { path: dir, recursive: true },
        user: user!,
      });
      expect(del.success, `recursive delete: ${del.message}`).toBe(true);
      if (del.success) {
        expect(del.data.nodesDeleted).toBeGreaterThanOrEqual(6);
      }
      expect(await listNames("/memories")).not.toContain(dir);
      expect(await readStatus(`${dir}/career.md`)).toBe(
        ErrorResponseTypes.NOT_FOUND.errorCode,
      );
    },
    TEST_TIMEOUT,
  );

  it(
    "still answers 404 for a path that is neither stored nor a template",
    async () => {
      const del = await sendTestRequest({
        toolExecutionContext: undefined,
        endpoint: deleteEndpoint.DELETE,
        data: { path: "/memories/identity/nope.md", recursive: false },
        user: user!,
      });
      expect(del.success).toBe(false);
      if (!del.success) {
        expect(del.errorType.errorCode).toBe(
          ErrorResponseTypes.NOT_FOUND.errorCode,
        );
      }
    },
    TEST_TIMEOUT,
  );
});
