import "server-only";

import { type SQL, sql } from "drizzle-orm";
import { EXECUTE_TOOL_ALIAS } from "next-vibe/execute-tool/constants";

import { chatMessages } from "../db";
import { VIDEO_TOOL_RESULT_NAMES } from "./tool-media-result";

/** Match completed video payloads, excluding execute-tool dispatch acknowledgments. */
export function storedVideoResultFilter(): SQL {
  const call = sql`${chatMessages.metadata}->'toolCall'`;
  const outer = sql`(${call}->'result')`;
  const direct = sql`TRIM(${call}->>'toolName')`;
  const wrapped = sql`${direct} = ${EXECUTE_TOOL_ALIAS}`;
  const result = sql`(CASE WHEN ${wrapped} AND jsonb_typeof(${outer}->'result') = 'object' THEN ${outer}->'result' ELSE ${outer} END)`;
  const names = sql.join(
    VIDEO_TOOL_RESULT_NAMES.map((name) => sql`${name}`),
    sql`, `,
  );
  return sql`(
    (${direct} IN (${names}) OR (${wrapped} AND TRIM(${call}->'args'->>'toolName') IN (${names})))
    AND ${call}->>'status' IS DISTINCT FROM 'failed'
    AND ${call}->>'status' IS DISTINCT FROM 'pending'
    AND ${call}->>'error' IS NULL
    AND ${outer}->>'mediaDeleted' IS DISTINCT FROM 'true'
    AND ${result}->>'mediaDeleted' IS DISTINCT FROM 'true'
    AND COALESCE(${result}->>'videoUrl', ${result}->>'file', ${result}->>'url', '') <> ''
  )`;
}
