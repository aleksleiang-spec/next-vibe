import "server-only";

/**
 * Growth experiments daily & cumulative report repository.
 *
 * Scopes account/payment lookups strictly to exposed leads (avoiding a full
 * users x leads lateral scan) so queries finish in seconds on production.
 * Supports both historical browser-assigned v1 pilots and cookieless
 * server-side experiments (low-credit-pack-nudge-v1, guest-credit-wall-v1).
 * Backward compatible with exposures recorded before `custom_event` was added:
 * rows with NULL or 'exposure' count as exposures; 'cta_click' rows count clicks.
 */
import { type SQL, sql } from "drizzle-orm";
import type { ResponseType } from "next-vibe/core/route/response.schema";
import {
  ErrorResponseTypes,
  fail,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import { EngagementTypes } from "next-vibe/identity/lead/enum";
import { UserRole } from "next-vibe/identity/roles/enum";
import type { EndpointLogger } from "next-vibe/logger/types";
import type { QueryResultRow } from "pg";

import { CreditTransactionType } from "@/credits/enum";
import {
  paidStatusSql,
  paymentKindSql,
  REPORTABLE_PAYMENT_SQL,
  usdSql,
} from "@/payment/analytics/money-sql";
import { PaymentStatus, RefundStatus } from "@/payment/enum";

import {
  DEFAULT_EXPERIMENTS_STARTED_AT,
  GROWTH_EXPERIMENT_IDS,
  GUEST_CREDIT_WALL_EXPERIMENT,
  LOW_CREDIT_PACK_NUDGE_EXPERIMENT,
  type GrowthExperimentId,
} from "./constants";
import type {
  ExperimentsReportRequestOutput,
  ExperimentsReportResponseOutput,
} from "./definition";
import { ExperimentFilter } from "./enum";
import type { ExperimentsReportT } from "./i18n";
import {
  type ArmRevenueMoments,
  emptyArmMetrics,
  evaluateExperimentComparison,
  type ExperimentArmMetrics,
} from "./stats";

const BOT_UA_PATTERN =
  "facebookexternalhit|meta-externalagent|meta-externalfetcher|meta-webindexer|facebookcatalog|facebookbot|gptbot|chatgpt-user|oai-searchbot|claudebot|claude-web|claude-user|claude-searchbot|anthropic-ai|perplexitybot|perplexity-user|ccbot|bytespider|amazonbot|applebot|cohere-ai|youbot|diffbot|ai2bot|duckassistbot|mistralai-user|timpibot|imagesiftbot|omgili|googlebot|google-inspectiontool|googleother|adsbot-google|mediapartners-google|storebot-google|apis-google|feedfetcher-google|google-read-aloud|google-site-verification|bingbot|bingpreview|msnbot|adidxbot|twitterbot|slackbot|slack-imgproxy|discordbot|telegrambot|whatsapp|linkedinbot|skypeuripreview|redditbot|pinterest|embedly|vkshare|iframely|mastodon|bluesky|cardyb|headlesschrome|phantomjs|puppeteer|playwright|selenium|webdriver|python-requests|python-urllib|^python/|aiohttp|httpx|^curl/|^wget/|go-http-client|node-fetch|undici|axios/|^bun/|^deno/|^java/|libwww|scrapy|httpclient|postmanruntime|guzzlehttp|lighthouse|gtmetrix|pingdom|[a-z0-9]{3,}bot\\y|\\ybot\\y|bot/|crawler|spider|slurp|crawling|uptime|monitor|scanner|archiver|validator|yandex|baiduspider|semrush|ahrefs|mj12|dotbot|petalbot|preview";

const CHROME_131_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const STALE_MAC_CHROME_PATTERN =
  "^Mozilla/5\\.0 \\(Macintosh; Intel Mac OS X [0-9_]+\\) AppleWebKit/537\\.36 \\(KHTML, like Gecko\\) Chrome/(133|142|150|158)\\.0\\.0\\.0 Safari/537\\.36$";

const INTERNAL_EMAIL_PATTERN =
  "(^|[+._-])(test|seed|demo)([+._@-]|$)|@(example\\.(com|org)|test\\.|unbottled\\.ai|next-vibe)";

const UUID_PATTERN = "^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$";

function isExperimentId(value: string): value is GrowthExperimentId {
  return GROWTH_EXPERIMENT_IDS.some((id) => id === value);
}

function isVariant(value: string): value is "control" | "treatment" {
  return value === "control" || value === "treatment";
}

function roundUsd(value: number): number {
  return Math.round(value * 100) / 100;
}

function resolveRequestedExperiments(
  filter: (typeof ExperimentFilter)[keyof typeof ExperimentFilter] | undefined,
): GrowthExperimentId[] {
  if (filter === ExperimentFilter.MODEL_STARTER_V1) {
    return ["model-starter-v1"];
  }
  if (filter === ExperimentFilter.PRICING_GUEST_SIGNUP_V1) {
    return ["pricing-guest-signup-v1"];
  }
  if (filter === ExperimentFilter.LOW_CREDIT_PACK_NUDGE_V1) {
    return [LOW_CREDIT_PACK_NUDGE_EXPERIMENT];
  }
  if (filter === ExperimentFilter.GUEST_CREDIT_WALL_V1) {
    return [GUEST_CREDIT_WALL_EXPERIMENT];
  }
  return [...GROWTH_EXPERIMENT_IDS];
}

function outcomesCte(
  startedIso: string,
  nowIso: string,
  filterId: string,
): SQL {
  const experimentIdsSql = sql.join(
    GROWTH_EXPERIMENT_IDS.map((id) => sql`${id}`),
    sql`, `,
  );

  return sql`
    WITH raw_events AS MATERIALIZED (
      SELECT e.id, e.lead_id, e.timestamp AS event_at,
        e.metadata->>'custom_experiment' AS experiment,
        e.metadata->>'abTestVariant' AS variant,
        coalesce(nullif(btrim(e.metadata->>'custom_event'), ''), 'exposure') AS event_kind,
        e.metadata->>'custom_model' AS model,
        coalesce(nullif(btrim(l.user_agent), ''), nullif(btrim(l.metadata->>'userAgent'), ''), nullif(btrim(e.user_agent), '')) AS ua,
        l.is_bot, l.created_at, l.email, l.converted_user_id, l.signed_up_at,
        l.metadata->>'anonymous' AS anonymous,
        coalesce(nullif(btrim(l.metadata->>'referer'), ''), '') AS referer,
        j.user_id AS journey_user, j.first_referrer_host, j.signed_up_at AS journey_signup, j.first_chat_at
      FROM lead_engagements e
      JOIN leads l ON l.id = e.lead_id
      LEFT JOIN growth_journeys j ON j.lead_id = l.id
      WHERE e.engagement_type = ${EngagementTypes.LEAD_ATTRIBUTION}
        AND e.timestamp >= ${startedIso}::timestamptz AT TIME ZONE 'UTC'
        AND e.metadata->>'custom_experiment' IN (${experimentIdsSql})
        AND (${filterId} = 'all' OR e.metadata->>'custom_experiment' = ${filterId})
        AND e.metadata->>'abTestVariant' IN ('control', 'treatment')
    ),
    exposures AS MATERIALIZED (
      SELECT * FROM raw_events WHERE event_kind = 'exposure'
    ),
    clicks AS MATERIALIZED (
      SELECT experiment, lead_id, event_at FROM raw_events WHERE event_kind = 'cta_click'
    ),
    first_exposure AS MATERIALIZED (
      SELECT DISTINCT ON (experiment, lead_id) *
      FROM exposures
      ORDER BY experiment, lead_id, event_at, id
    ),
    clean AS MATERIALIZED (
      SELECT x.*,
        (NOT x.is_bot AND x.ua IS NOT NULL AND x.ua !~* ${BOT_UA_PATTERN}
          AND NOT (
            (
              (x.ua = ${CHROME_131_UA}
               AND x.created_at >= timestamp '2026-11-20' AND x.anonymous IS NOT DISTINCT FROM 'true'
               AND x.referer = '/' AND x.first_referrer_host IS NOT DISTINCT FROM 'google.com')
              OR (x.ua ~ ${STALE_MAC_CHROME_PATTERN}
                  AND x.created_at >= timestamp '2026-11-14' AND x.first_referrer_host IS NULL AND x.referer = '')
            )
            AND x.email IS NULL AND x.converted_user_id IS NULL AND x.journey_user IS NULL
            AND x.signed_up_at IS NULL AND x.journey_signup IS NULL AND x.first_chat_at IS NULL
            AND NOT EXISTS (SELECT 1 FROM chat_threads t WHERE t.lead_id = x.lead_id)
          )
        )
        AND NOT EXISTS (
          SELECT 1 FROM users u WHERE u.id = coalesce(x.journey_user, x.converted_user_id)
          AND (u.is_banned
            OR u.email ~* ${INTERNAL_EMAIL_PATTERN}
            OR EXISTS (SELECT 1 FROM user_roles r WHERE r.user_id = u.id AND r.role = ${UserRole.ADMIN}))
        ) AS human,
        EXISTS (
          SELECT 1 FROM exposures e2
          WHERE e2.experiment = x.experiment AND e2.lead_id = x.lead_id AND e2.variant <> x.variant
        ) AS crossover
      FROM first_exposure x
    ),
    exposed_users AS MATERIALIZED (
      SELECT DISTINCT coalesce(ull.user_id, c.journey_user, c.converted_user_id) AS user_id,
        c.lead_id,
        CASE WHEN ull.link_reason = 'signup' THEN 0 ELSE 1 END AS link_priority
      FROM clean c
      LEFT JOIN user_lead_links ull ON ull.lead_id = c.lead_id
      WHERE coalesce(ull.user_id, c.journey_user, c.converted_user_id) IS NOT NULL
    ),
    eligible_accounts AS MATERIALIZED (
      SELECT eu.lead_id, u.id AS user_id, u.created_at, min(eu.link_priority) AS link_priority
      FROM exposed_users eu
      JOIN users u ON u.id = eu.user_id
      WHERE NOT u.is_banned
        AND u.email !~* ${INTERNAL_EMAIL_PATTERN}
        AND NOT EXISTS (SELECT 1 FROM user_roles r WHERE r.user_id = u.id AND r.role = ${UserRole.ADMIN})
      GROUP BY eu.lead_id, u.id, u.created_at
    ),
    pay AS MATERIALIZED (
      SELECT user_id, min(updated_at) AS first_paid_at
      FROM payment_transactions pt
      WHERE pt.status = ${PaymentStatus.SUCCEEDED} AND pt.amount > 0
        AND ${REPORTABLE_PAYMENT_SQL}
        AND pt.user_id IN (SELECT user_id FROM eligible_accounts)
      GROUP BY user_id
    ),
    pack_tx AS MATERIALIZED (
      SELECT pt.id,
        pt.user_id,
        pt.updated_at AS paid_at,
        ${usdSql("pt.amount", "pt.currency")}::double precision AS gross_usd,
        CASE
          WHEN coalesce(ref.refunded_usd, 0) > 0 THEN ref.refunded_usd
          WHEN pt.status = ${PaymentStatus.REFUNDED} THEN ${usdSql("pt.amount", "pt.currency")}::double precision
          ELSE 0::double precision
        END AS refunded_usd,
        (coalesce(ref.refunded_usd, 0) > 0 OR pt.status = ${PaymentStatus.REFUNDED}) AS is_refunded
      FROM payment_transactions pt
      LEFT JOIN LATERAL (
        SELECT sum(${usdSql("pr.amount", "pr.currency")})::double precision AS refunded_usd
        FROM payment_refunds pr
        WHERE pr.transaction_id = pt.id
          AND pr.status = ${RefundStatus.SUCCEEDED}
      ) ref ON true
      WHERE ${paidStatusSql("pt")}
        AND pt.amount > 0
        AND ${paymentKindSql("pt")} = 'pack'
        AND ${REPORTABLE_PAYMENT_SQL}
        AND pt.user_id IN (SELECT user_id FROM eligible_accounts)
        AND pt.updated_at >= ${startedIso}::timestamptz AT TIME ZONE 'UTC'
    ),
    usage_events AS MATERIALIZED (
      SELECT w.user_id,
        coalesce(
          CASE WHEN ct.metadata->>'actorLeadId' ~* ${UUID_PATTERN}
            THEN (ct.metadata->>'actorLeadId')::uuid END,
          w.lead_id
        ) AS acting_lead,
        ct.model_id, ct.created_at
      FROM credit_transactions ct
      JOIN credit_wallets w ON w.id = ct.wallet_id
      WHERE ct.type = ${CreditTransactionType.USAGE}
        AND ct.amount < 0
        AND ct.created_at >= ${startedIso}::timestamptz AT TIME ZONE 'UTC'
    ),
    outcomes AS (
      SELECT c.*,
        (acct.created_at IS NOT NULL AND acct.created_at < c.event_at) AS pre_existing_account,
        c.event_at <= (${nowIso}::timestamptz AT TIME ZONE 'UTC') - interval '24 hours' AS mature_24h,
        c.event_at <= (${nowIso}::timestamptz AT TIME ZONE 'UTC') - interval '7 days' AS mature_7d,
        c.event_at <= (${nowIso}::timestamptz AT TIME ZONE 'UTC') - interval '30 days' AS mature_30d,
        EXISTS (
          SELECT 1 FROM clicks cl
          WHERE cl.experiment = c.experiment AND cl.lead_id = c.lead_id
            AND cl.event_at >= c.event_at AND cl.event_at < c.event_at + interval '24 hours'
        ) AS clicked_cta_24h,
        EXISTS (
          SELECT 1 FROM clicks cl
          WHERE cl.experiment = c.experiment AND cl.lead_id = c.lead_id
            AND cl.event_at >= c.event_at
        ) AS clicked_cta_obs,
        EXISTS (
          SELECT 1 FROM usage_events e
          WHERE e.model_id = c.model
            AND e.created_at >= c.event_at AND e.created_at < c.event_at + interval '24 hours'
            AND (e.acting_lead = c.lead_id OR (e.acting_lead IS NULL AND e.user_id = acct.user_id))
        ) AS used_model_24h,
        EXISTS (
          SELECT 1 FROM usage_events e
          WHERE e.created_at >= c.event_at AND e.created_at < c.event_at + interval '24 hours'
            AND (e.acting_lead = c.lead_id OR (e.acting_lead IS NULL AND e.user_id = acct.user_id))
        ) AS used_any_model_24h,
        (c.first_chat_at >= c.event_at AND c.first_chat_at < c.event_at + interval '24 hours') AS stamped_chat_24h,
        (acct.created_at >= c.event_at AND acct.created_at < c.event_at + interval '24 hours') AS signed_up_24h,
        (acct.created_at >= c.event_at AND acct.created_at < c.event_at + interval '7 days') AS signed_up_7d,
        (p.first_paid_at >= c.event_at AND p.first_paid_at < c.event_at + interval '30 days') AS paid_30d,
        (coalesce(pk_agg.pack_orders_7d, 0) > 0) AS pack_bought_7d,
        (coalesce(pk_agg.pack_orders_obs, 0) > 0) AS pack_bought_obs,
        coalesce(pk_agg.pack_refunded_obs, false) AS pack_refunded_obs,
        coalesce(pk_agg.pack_gross_usd, 0)::double precision AS pack_gross_usd,
        coalesce(pk_agg.pack_refunded_usd, 0)::double precision AS pack_refunded_usd,
        coalesce(pk_agg.pack_net_usd, 0)::double precision AS pack_net_usd,
        coalesce(pk_agg.pack_net_7d_usd, 0)::double precision AS pack_net_7d_usd
      FROM clean c
      LEFT JOIN LATERAL (
        SELECT a.* FROM eligible_accounts a
        WHERE a.lead_id = c.lead_id
        ORDER BY a.link_priority, a.created_at, a.user_id LIMIT 1
      ) acct ON true
      LEFT JOIN pay p ON p.user_id = acct.user_id
      LEFT JOIN LATERAL (
        SELECT
          count(*) FILTER (WHERE pk.paid_at < c.event_at + interval '7 days')::int AS pack_orders_7d,
          count(*)::int AS pack_orders_obs,
          bool_or(pk.is_refunded) AS pack_refunded_obs,
          coalesce(sum(pk.gross_usd), 0)::double precision AS pack_gross_usd,
          coalesce(sum(pk.refunded_usd), 0)::double precision AS pack_refunded_usd,
          coalesce(sum(pk.gross_usd - pk.refunded_usd), 0)::double precision AS pack_net_usd,
          coalesce(sum(pk.gross_usd - pk.refunded_usd) FILTER (WHERE pk.paid_at < c.event_at + interval '7 days'), 0)::double precision AS pack_net_7d_usd
        FROM pack_tx pk
        WHERE pk.user_id = acct.user_id
          AND pk.paid_at >= c.event_at
          AND pk.paid_at < c.event_at + interval '30 days'
      ) pk_agg ON true
    )
  `;
}

interface ArmDbRow extends QueryResultRow {
  experiment: string;
  variant: string;
  raw_exposed: number;
  human_exposed: number;
  human_crossovers: number;
  pre_existing_accounts: number;
  clicked_cta_24h: number;
  clicked_cta_obs: number;
  human_mature_24h: number;
  used_model_24h: number;
  used_any_model_24h: number;
  stamped_chat_24h: number;
  used_model_obs: number;
  signed_up_24h_obs: number;
  signed_up_obs: number;
  human_mature_7d: number;
  signed_up_7d: number;
  human_mature_30d: number;
  first_paid_30d: number;
  paid_obs: number;
  pack_buyers_7d: number;
  pack_buyers_obs: number;
  pack_refunded_obs: number;
  pack_gross_usd: number;
  pack_refunded_usd: number;
  pack_net_usd: number;
  pack_net_7d_usd: number;
  pack_net_7d_sum_sq: number;
}

interface DailyDbRow extends QueryResultRow {
  day: string;
  experiment: string;
  variant: string;
  raw_exposed: number;
  human_exposed: number;
  cta_clicks: number;
  used_model_24h: number;
  stamped_chat_24h: number;
  signed_up: number;
  pack_buyers: number;
  pack_net_usd: number;
}

function toArmMetrics(row: ArmDbRow): {
  metrics: ExperimentArmMetrics;
  moments: ArmRevenueMoments;
} {
  return {
    metrics: {
      rawExposed: Number(row.raw_exposed),
      humanExposed: Number(row.human_exposed),
      humanCrossovers: Number(row.human_crossovers),
      preExistingAccounts: Number(row.pre_existing_accounts),
      clickedCta24h: Number(row.clicked_cta_24h),
      clickedCtaObs: Number(row.clicked_cta_obs),
      humanMature24h: Number(row.human_mature_24h),
      usedModel24h: Number(row.used_model_24h),
      usedAnyModel24h: Number(row.used_any_model_24h),
      stampedChat24h: Number(row.stamped_chat_24h),
      usedModelObs: Number(row.used_model_obs),
      signedUp24hObs: Number(row.signed_up_24h_obs),
      signedUpObs: Number(row.signed_up_obs),
      humanMature7d: Number(row.human_mature_7d),
      signedUp7d: Number(row.signed_up_7d),
      humanMature30d: Number(row.human_mature_30d),
      firstPaid30d: Number(row.first_paid_30d),
      paidObs: Number(row.paid_obs),
      packBuyers7d: Number(row.pack_buyers_7d),
      packBuyersObs: Number(row.pack_buyers_obs),
      packRefundedObs: Number(row.pack_refunded_obs),
      packGrossRevenueUsd: roundUsd(Number(row.pack_gross_usd)),
      packRefundedUsd: roundUsd(Number(row.pack_refunded_usd)),
      packNetRevenueUsd: roundUsd(Number(row.pack_net_usd)),
      packNetRevenue7dUsd: roundUsd(Number(row.pack_net_7d_usd)),
    },
    moments: {
      net7dSumSq: Number(row.pack_net_7d_sum_sq),
    },
  };
}

export class ExperimentsReportRepository {
  static async getReport(
    data: ExperimentsReportRequestOutput,
    t: ExperimentsReportT,
    logger: EndpointLogger,
    now: Date = new Date(),
  ): Promise<ResponseType<ExperimentsReportResponseOutput>> {
    try {
      const startedRaw = data.startedAt ?? DEFAULT_EXPERIMENTS_STARTED_AT;
      const parsedStart = new Date(startedRaw);
      if (Number.isNaN(parsedStart.getTime())) {
        return fail({
          message: t("get.errors.validation.description"),
          errorType: ErrorResponseTypes.VALIDATION_ERROR,
        });
      }
      const startedIso = parsedStart.toISOString();
      const nowIso = now.toISOString();
      const requested = resolveRequestedExperiments(data.experiment);
      const filterId = requested.length === 1 ? requested[0] : "all";

      const cte = outcomesCte(startedIso, nowIso, filterId);
      const [armResult, dailyResult] = await Promise.all([
        db.execute<ArmDbRow>(sql`
          ${cte}
          SELECT experiment, variant,
            count(*)::int AS raw_exposed,
            count(*) FILTER (WHERE human)::int AS human_exposed,
            count(*) FILTER (WHERE human AND crossover)::int AS human_crossovers,
            count(*) FILTER (WHERE human AND pre_existing_account)::int AS pre_existing_accounts,
            count(*) FILTER (WHERE human AND mature_24h AND clicked_cta_24h)::int AS clicked_cta_24h,
            count(*) FILTER (WHERE human AND clicked_cta_obs)::int AS clicked_cta_obs,
            count(*) FILTER (WHERE human AND mature_24h)::int AS human_mature_24h,
            count(*) FILTER (WHERE human AND mature_24h AND used_model_24h)::int AS used_model_24h,
            count(*) FILTER (WHERE human AND mature_24h AND used_any_model_24h)::int AS used_any_model_24h,
            count(*) FILTER (WHERE human AND mature_24h AND stamped_chat_24h)::int AS stamped_chat_24h,
            count(*) FILTER (WHERE human AND used_model_24h)::int AS used_model_obs,
            count(*) FILTER (WHERE human AND signed_up_24h)::int AS signed_up_24h_obs,
            count(*) FILTER (WHERE human AND signed_up_7d)::int AS signed_up_obs,
            count(*) FILTER (WHERE human AND mature_7d)::int AS human_mature_7d,
            count(*) FILTER (WHERE human AND mature_7d AND signed_up_7d)::int AS signed_up_7d,
            count(*) FILTER (WHERE human AND mature_30d)::int AS human_mature_30d,
            count(*) FILTER (WHERE human AND mature_30d AND paid_30d)::int AS first_paid_30d,
            count(*) FILTER (WHERE human AND paid_30d)::int AS paid_obs,
            count(*) FILTER (WHERE human AND mature_7d AND pack_bought_7d)::int AS pack_buyers_7d,
            count(*) FILTER (WHERE human AND pack_bought_obs)::int AS pack_buyers_obs,
            count(*) FILTER (WHERE human AND pack_refunded_obs)::int AS pack_refunded_obs,
            coalesce(sum(pack_gross_usd) FILTER (WHERE human), 0)::double precision AS pack_gross_usd,
            coalesce(sum(pack_refunded_usd) FILTER (WHERE human), 0)::double precision AS pack_refunded_usd,
            coalesce(sum(pack_net_usd) FILTER (WHERE human), 0)::double precision AS pack_net_usd,
            coalesce(sum(pack_net_7d_usd) FILTER (WHERE human AND mature_7d), 0)::double precision AS pack_net_7d_usd,
            coalesce(sum(pack_net_7d_usd * pack_net_7d_usd) FILTER (WHERE human AND mature_7d), 0)::double precision AS pack_net_7d_sum_sq
          FROM outcomes
          GROUP BY experiment, variant
          ORDER BY experiment, variant
        `),
        db.execute<DailyDbRow>(sql`
          ${cte}
          SELECT to_char(date_trunc('day', event_at), 'YYYY-MM-DD') AS day,
            experiment, variant,
            count(*)::int AS raw_exposed,
            count(*) FILTER (WHERE human)::int AS human_exposed,
            count(*) FILTER (WHERE human AND clicked_cta_obs)::int AS cta_clicks,
            count(*) FILTER (WHERE human AND used_model_24h)::int AS used_model_24h,
            count(*) FILTER (WHERE human AND stamped_chat_24h)::int AS stamped_chat_24h,
            count(*) FILTER (WHERE human AND signed_up_7d)::int AS signed_up,
            count(*) FILTER (WHERE human AND pack_bought_obs)::int AS pack_buyers,
            coalesce(sum(pack_net_usd) FILTER (WHERE human), 0)::double precision AS pack_net_usd
          FROM outcomes
          GROUP BY 1, 2, 3
          ORDER BY 2, 1, 3
        `),
      ]);

      const byExp = new Map<
        GrowthExperimentId,
        {
          control: ExperimentArmMetrics;
          treatment: ExperimentArmMetrics;
          moments: { control: ArmRevenueMoments; treatment: ArmRevenueMoments };
        }
      >();
      for (const expId of requested) {
        byExp.set(expId, {
          control: emptyArmMetrics(),
          treatment: emptyArmMetrics(),
          moments: {
            control: { net7dSumSq: 0 },
            treatment: { net7dSumSq: 0 },
          },
        });
      }
      for (const row of armResult.rows) {
        if (!isExperimentId(row.experiment) || !isVariant(row.variant)) {
          continue;
        }
        const pair = byExp.get(row.experiment);
        if (pair) {
          const parsed = toArmMetrics(row);
          pair[row.variant] = parsed.metrics;
          pair.moments[row.variant] = parsed.moments;
        }
      }

      const experiments = requested.map((experiment) => {
        const pair = byExp.get(experiment) ?? {
          control: emptyArmMetrics(),
          treatment: emptyArmMetrics(),
          moments: {
            control: { net7dSumSq: 0 },
            treatment: { net7dSumSq: 0 },
          },
        };
        return {
          experiment,
          control: pair.control,
          treatment: pair.treatment,
          comparison: evaluateExperimentComparison(
            experiment,
            pair.control,
            pair.treatment,
            pair.moments,
          ),
        };
      });

      const daily = dailyResult.rows.flatMap((row) => {
        if (!isExperimentId(row.experiment) || !isVariant(row.variant)) {
          return [];
        }
        return [
          {
            day: row.day,
            experiment: row.experiment,
            variant: row.variant,
            rawExposed: Number(row.raw_exposed),
            humanExposed: Number(row.human_exposed),
            ctaClicks: Number(row.cta_clicks),
            usedModel24h: Number(row.used_model_24h),
            stampedChat24h: Number(row.stamped_chat_24h),
            signedUp: Number(row.signed_up),
            packBuyers: Number(row.pack_buyers),
            packNetRevenueUsd: roundUsd(Number(row.pack_net_usd)),
          },
        ];
      });

      return success({
        startedAtUsed: startedIso,
        queriedAt: nowIso,
        experiments,
        daily,
      });
    } catch (error) {
      logger.error("Growth experiments report failed", parseError(error));
      return fail({
        message: t("get.errors.server.description"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }
}
