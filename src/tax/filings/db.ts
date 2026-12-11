import { sql } from "drizzle-orm";
import {
  check,
  date,
  foreignKey,
  index,
  pgTable,
  text,
  timestamp,
  unique,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

import { companies } from "@/companies/db";

import {
  FilingKindDB,
  FilingMode,
  FilingModeDB,
  FilingRelationDB,
  FilingSourceDB,
  FilingStatus,
  FilingStatusDB,
} from "./enum";

export const statutoryFilings = pgTable(
  "statutory_filings",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    companyId: uuid("company_id")
      .notNull()
      .references(() => companies.id, { onDelete: "restrict" }),
    country: text("country").notNull(),
    kind: text("kind", { enum: FilingKindDB }).notNull(),
    mode: text("mode", { enum: FilingModeDB }).notNull(),
    status: text("status", { enum: FilingStatusDB }).notNull(),
    source: text("source", { enum: FilingSourceDB }).notNull(),
    period: text("period"),
    periodFrom: date("period_from").notNull(),
    periodTo: date("period_to").notNull(),
    formCode: text("form_code").notNull(),
    formVariant: text("form_variant"),
    formValidFrom: date("form_valid_from"),
    formValidTo: date("form_valid_to"),
    formUrl: text("form_url"),
    portalName: text("portal_name"),
    portalUrl: text("portal_url"),
    portalGuide: text("portal_guide"),
    previousId: uuid("previous_id"),
    relation: text("relation", { enum: FilingRelationDB }),
    artifactName: text("artifact_name").notNull(),
    artifactMime: text("artifact_mime").notNull(),
    artifactSha256: text("artifact_sha256").notNull(),
    artifactContents: text("artifact_contents").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    createdBy: uuid("created_by").notNull(),
    createdPlatform: text("created_platform").notNull(),
    downloadedAt: timestamp("downloaded_at", { withTimezone: true }),
    downloadedBy: uuid("downloaded_by"),
    downloadedPlatform: text("downloaded_platform"),
    resolvedAt: timestamp("resolved_at", { withTimezone: true }),
    resolvedBy: uuid("resolved_by"),
    resolvedPlatform: text("resolved_platform"),
    sandboxReference: text("sandbox_reference"),
    receiptReference: text("receipt_reference"),
    receiptReferenceKey: text("receipt_reference_key"),
    receiptIssuer: text("receipt_issuer"),
    submittedOn: date("submitted_on"),
    acknowledgedOn: date("acknowledged_on"),
    receiptName: text("receipt_name"),
    receiptMime: text("receipt_mime"),
    receiptSha256: text("receipt_sha256"),
    receiptContents: text("receipt_contents"),
  },
  (row) => [
    unique("statutory_filings_company_id_key").on(row.companyId, row.id),
    foreignKey({
      name: "statutory_filings_previous_company_fk",
      columns: [row.companyId, row.previousId],
      foreignColumns: [row.companyId, row.id],
    }).onDelete("restrict"),
    unique("statutory_filings_one_successor").on(row.companyId, row.previousId),
    uniqueIndex("statutory_filings_original_key")
      .on(
        row.companyId,
        row.country,
        row.kind,
        row.formCode,
        row.mode,
        row.periodFrom,
        row.periodTo,
      )
      .where(sql`${row.previousId} is null`),
    unique("statutory_filings_receipt_reference_key").on(
      row.companyId,
      row.country,
      row.receiptReferenceKey,
    ),
    unique("statutory_filings_receipt_hash_key").on(
      row.companyId,
      row.receiptSha256,
    ),
    index("statutory_filings_company_history_idx").on(
      row.companyId,
      row.createdAt,
      row.id,
    ),
    check(
      "statutory_filings_period_order",
      sql`${row.periodFrom} <= ${row.periodTo}`,
    ),
    check(
      "statutory_filings_relation_pair",
      sql`(${row.previousId} is null) = (${row.relation} is null) and ${row.previousId} is distinct from ${row.id}`,
    ),
    check(
      "statutory_filings_download_audit",
      sql`num_nonnulls(${row.downloadedAt}, ${row.downloadedBy}, ${row.downloadedPlatform}) in (0, 3)`,
    ),
    check(
      "statutory_filings_resolution_audit",
      sql`num_nonnulls(${row.resolvedAt}, ${row.resolvedBy}, ${row.resolvedPlatform}) in (0, 3)`,
    ),
    check(
      "statutory_filings_receipt_audit",
      sql`num_nonnulls(${row.receiptReference}, ${row.receiptReferenceKey}, ${row.receiptIssuer}, ${row.submittedOn}, ${row.acknowledgedOn}, ${row.receiptName}, ${row.receiptMime}, ${row.receiptSha256}, ${row.receiptContents}) in (0, 9) and ${row.submittedOn} <= ${row.acknowledgedOn}`,
    ),
    check(
      "statutory_filings_status_evidence",
      sql`
    (${row.status} = ${sql.raw(`'${FilingStatus.DRAFT}'`)} and ${row.downloadedAt} is null and ${row.resolvedAt} is null and ${row.sandboxReference} is null and ${row.receiptSha256} is null)
    or (${row.status} = ${sql.raw(`'${FilingStatus.DOWNLOADED}'`)} and ${row.mode} = ${sql.raw(`'${FilingMode.MANUAL}'`)} and ${row.downloadedAt} is not null and ${row.resolvedAt} is null and ${row.sandboxReference} is null and ${row.receiptSha256} is null)
    or (${row.status} = ${sql.raw(`'${FilingStatus.SIMULATED}'`)} and ${row.mode} = ${sql.raw(`'${FilingMode.SANDBOX}'`)} and ${row.downloadedAt} is null and ${row.resolvedAt} is not null and ${row.sandboxReference} is not null and ${row.receiptSha256} is null)
    or (${row.status} = ${sql.raw(`'${FilingStatus.CONFIRMED}'`)} and ${row.mode} = ${sql.raw(`'${FilingMode.MANUAL}'`)} and ${row.downloadedAt} is not null and ${row.resolvedAt} is not null and ${row.sandboxReference} is null and ${row.receiptSha256} is not null)
  `,
    ),
  ],
);

// Register queries deliberately omit both originals. Only authorized document
// actions select or return their bytes.
export const filingHistoryColumns = {
  id: statutoryFilings.id,
  companyId: statutoryFilings.companyId,
  country: statutoryFilings.country,
  kind: statutoryFilings.kind,
  mode: statutoryFilings.mode,
  status: statutoryFilings.status,
  source: statutoryFilings.source,
  period: statutoryFilings.period,
  periodFrom: statutoryFilings.periodFrom,
  periodTo: statutoryFilings.periodTo,
  formCode: statutoryFilings.formCode,
  formVariant: statutoryFilings.formVariant,
  formValidFrom: statutoryFilings.formValidFrom,
  formValidTo: statutoryFilings.formValidTo,
  formUrl: statutoryFilings.formUrl,
  portalName: statutoryFilings.portalName,
  portalUrl: statutoryFilings.portalUrl,
  portalGuide: statutoryFilings.portalGuide,
  previousId: statutoryFilings.previousId,
  relation: statutoryFilings.relation,
  artifactName: statutoryFilings.artifactName,
  artifactSha256: statutoryFilings.artifactSha256,
  createdAt: statutoryFilings.createdAt,
  createdBy: statutoryFilings.createdBy,
  createdPlatform: statutoryFilings.createdPlatform,
  downloadedAt: statutoryFilings.downloadedAt,
  downloadedBy: statutoryFilings.downloadedBy,
  downloadedPlatform: statutoryFilings.downloadedPlatform,
  resolvedAt: statutoryFilings.resolvedAt,
  resolvedBy: statutoryFilings.resolvedBy,
  resolvedPlatform: statutoryFilings.resolvedPlatform,
  sandboxReference: statutoryFilings.sandboxReference,
  receiptReference: statutoryFilings.receiptReference,
  receiptIssuer: statutoryFilings.receiptIssuer,
  submittedOn: statutoryFilings.submittedOn,
  acknowledgedOn: statutoryFilings.acknowledgedOn,
  receiptName: statutoryFilings.receiptName,
  receiptSha256: statutoryFilings.receiptSha256,
};
