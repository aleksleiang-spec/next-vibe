import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import operationsDefinition from "next-vibe/logger/operations-summary/definition";
import type { OperationsSummary } from "next-vibe/logger/operations-summary/summary";
import type { Platform } from "next-vibe/platforms/platforms";
import { CRON_STATS_ALIAS } from "next-vibe/tasks/cron/stats/constants";
import { TaskHealthFilter } from "next-vibe/tasks/cron/stats/enum";

import { NotificationTypeDB } from "@/notifications/enum";
import notificationsDefinition, {
  type NotificationsListGetResponseOutput,
} from "@/notifications/list/definition";

import { permissionsRegistry } from "../../core/permissions/registry";

export function getTodaySource(
  user: JwtPayloadType,
  platform: Platform,
  preview: boolean,
): "operations" | "account" | undefined {
  // A role preview changes catalog visibility, but API reads still use the
  // signed-in actor's session.
  if (preview || user.isPublic) {
    return undefined;
  }
  if (
    permissionsRegistry.validateEndpointAccess(
      operationsDefinition.GET,
      user,
      platform,
    ).allowed
  ) {
    return "operations";
  }
  return permissionsRegistry.validateEndpointAccess(
    notificationsDefinition.GET,
    user,
    platform,
  ).allowed
    ? "account"
    : undefined;
}

type OperationsFollowUp = Pick<
  OperationsSummary["attention"][number],
  "count" | "drill"
> & { label: "errorAlert" | "taskAlert" };

export function getOperationsQueue(summary: OperationsSummary): {
  items: OperationsFollowUp[];
  partial: boolean;
} {
  return {
    items: summary.attention.flatMap<OperationsFollowUp>((alert) => {
      const { count, drill, label } = alert;
      if (count === 0 || (label !== "errorAlert" && label !== "taskAlert")) {
        return [];
      }
      return [
        {
          label,
          count,
          drill: {
            ...drill,
            // The source's task-health alias is a metric. The cron report
            // supports a row-level view of the same enabled failing tasks.
            alias: label === "errorAlert" ? drill.alias : CRON_STATS_ALIAS,
            args: {
              ...drill.args,
              ...(label === "errorAlert"
                ? { group: "false" }
                : { health: TaskHealthFilter.FAILING }),
            },
          },
        },
      ];
    }),
    // The source's attentionAvailable flag also covers the fleet check. Its
    // unhealthy total includes disconnected peers, which has no exact drill.
    partial: ["errors", "tasks"].some((label) => {
      const metric = summary.kpis.find((entry) => entry.label === label);
      return !metric || metric.value === null;
    }),
  };
}

export const TODAY_NOTIFICATION_LIMIT = 3;

export function getAccountQueue(data: NotificationsListGetResponseOutput): {
  count: number;
  items: {
    id: string;
    type: (typeof NotificationTypeDB)[number] | undefined;
    createdAt: NotificationsListGetResponseOutput["notifications"][number]["createdAt"];
  }[];
} {
  return {
    count: data.unreadCount,
    items: data.notifications
      .filter(({ read }) => !read)
      .slice(0, Math.min(data.unreadCount, TODAY_NOTIFICATION_LIMIT))
      .map(({ id, type, createdAt }) => ({
        id,
        type: NotificationTypeDB.find((value) => value === type),
        createdAt,
      })),
  };
}
