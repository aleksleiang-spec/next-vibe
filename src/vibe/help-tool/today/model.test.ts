import { describe, expect, test } from "bun:test";
import type { JwtPrivatePayloadType } from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import errorLogsDefinition from "next-vibe/logger/error-monitor/logs/definition";
import {
  ErrorLogLevelFilter,
  ErrorLogStatusFilter,
} from "next-vibe/logger/error-monitor/logs/enum";
import { summarizeOperations } from "next-vibe/logger/operations-summary/summary";
import { Platform } from "next-vibe/platforms/platforms";
import taskHealthDefinition from "next-vibe/tasks/cron/stats/definition";
import { TaskHealthFilter } from "next-vibe/tasks/cron/stats/enum";
import { AnalyticsRange } from "next-vibe/unified-ui/analytics/enum";
import { deserializeNavigationData } from "next-vibe/unified-ui/hooks/use-url-nav-stack";

import { NotificationType } from "@/notifications/enum";
import type { NotificationItem } from "@/notifications/list/definition";

import { getAccountQueue, getOperationsQueue, getTodaySource } from "./model";

const admin: JwtPrivatePayloadType = {
  id: "c693c7d2-63e1-4bd0-8dcb-253ab73c5f16",
  leadId: "eacd28d4-0f36-4d05-b290-49e22b7f6392",
  isPublic: false,
  roles: [UserPermissionRole.ADMIN],
};

describe("Today source permissions", () => {
  test("chooses operations for an authorized admin and self data for customer and partner accounts", () => {
    expect(getTodaySource(admin, Platform.NEXT_PAGE, false)).toBe("operations");
    for (const role of [
      UserPermissionRole.CUSTOMER,
      UserPermissionRole.PARTNER_ADMIN,
      UserPermissionRole.PARTNER_EMPLOYEE,
    ]) {
      expect(
        getTodaySource({ ...admin, roles: [role] }, Platform.NEXT_PAGE, false),
      ).toBe("account");
    }
  });

  test("withholds both reads during preview and for a guest or an unauthorized account", () => {
    expect(getTodaySource(admin, Platform.NEXT_PAGE, true)).toBeUndefined();
    expect(
      getTodaySource({ ...admin, roles: [] }, Platform.NEXT_PAGE, false),
    ).toBeUndefined();
    expect(
      getTodaySource(
        {
          isPublic: true,
          leadId: admin.leadId,
          roles: [UserPermissionRole.PUBLIC],
        },
        Platform.NEXT_PAGE,
        false,
      ),
    ).toBeUndefined();
  });
});

describe("Today follow-ups", () => {
  test("binds operation counts to matching GET filters", () => {
    const queue = getOperationsQueue(
      summarizeOperations("2026-12-03", {
        errors: 9,
        tasks: 4,
        connections: 7,
      }),
    );
    const [errors, tasks] = queue.items;
    expect(queue.items).toHaveLength(2);
    expect(queue.partial).toBe(false);
    expect(errors).toMatchObject({ count: 9, drill: { alias: "error-logs" } });
    expect(tasks).toMatchObject({
      count: 4,
      drill: { alias: taskHealthDefinition.GET.aliases?.[0] },
    });
    const errorsSchema = errorLogsDefinition.GET.requestSchema;
    const tasksSchema = taskHealthDefinition.GET.requestSchema;
    expect(
      errorsSchema.safeParse(
        deserializeNavigationData(errors?.drill.args ?? {}, errorsSchema),
      ),
    ).toMatchObject({
      success: true,
      data: {
        group: false,
        level: ErrorLogLevelFilter.ERROR,
        status: ErrorLogStatusFilter.ACTIVE,
        range: AnalyticsRange.ALL_TIME,
      },
    });
    expect(
      tasksSchema.safeParse(
        deserializeNavigationData(tasks?.drill.args ?? {}, tasksSchema),
      ),
    ).toMatchObject({
      success: true,
      data: { health: TaskHealthFilter.FAILING },
    });
  });

  test("distinguishes clear checks from unavailable checks", () => {
    const clear = getOperationsQueue(
      summarizeOperations("2026-12-03", {
        errors: 0,
        tasks: 0,
        connections: null,
      }),
    );
    const partial = getOperationsQueue(
      summarizeOperations("2026-12-03", {
        errors: null,
        tasks: 1,
        connections: 0,
      }),
    );
    expect(clear).toEqual({ items: [], partial: false });
    expect(partial.partial).toBe(true);
    expect(partial.items.map(({ count }) => count)).toEqual([1]);
  });

  test("uses the account total, keeps unread rows and discards notification links and stored copy", () => {
    const createdAt = new Date("2026-12-03T12:00:00Z");
    const item: NotificationItem = {
      id: "notification",
      title: "Stored title",
      body: "Stored body",
      type: NotificationType.TASK_COMPLETE,
      link: "/tools/error-logs",
      read: false,
      createdAt,
    };
    const page = {
      notifications: [
        item,
        { ...item, id: "read", read: true },
        { ...item, id: "unknown", type: "custom" },
      ],
      unreadCount: 52,
      paginationInfo: { totalCount: 100, pageCount: 34 },
    };
    expect(getAccountQueue(page)).toEqual({
      count: 52,
      items: [
        { createdAt, id: item.id, type: NotificationType.TASK_COMPLETE },
        { createdAt, id: "unknown", type: undefined },
      ],
    });
    expect(getAccountQueue({ ...page, unreadCount: 0 })).toEqual({
      count: 0,
      items: [],
    });
  });
});
