import { z } from "zod";

import { endpointUiMetaSchema } from "../../core/definition/ui-metadata";
import type { CountryLanguage } from "../../core/i18n/core/config";

const jobSchema = endpointUiMetaSchema.shape.job.unwrap();

export const libraryCatalogEntrySchema = z.object({
  route: z.string(),
  aliases: z.array(z.string()).optional(),
  keywords: z.array(z.string()).optional(),
  title: z.string(),
  description: z.string(),
  categoryLabel: z.string(),
  kind: endpointUiMetaSchema.shape.kind.unwrap(),
  job: jobSchema,
  scope: endpointUiMetaSchema.shape.scope.unwrap(),
  webPage: endpointUiMetaSchema.shape.webPage,
  space: z.string().optional(),
  recordOf: z.string().optional(),
  picker: z
    .object({ route: z.string(), field: z.string(), recordParam: z.string() })
    .optional(),
});

export const libraryCatalogSchema = z.object({
  companyId: z.uuid().optional(),
  selfOnly: z.boolean(),
  jobs: z.array(z.object({ id: jobSchema, count: z.int().positive() })),
  entries: z.array(libraryCatalogEntrySchema),
});

export type LibraryCatalogEntry = z.infer<typeof libraryCatalogEntrySchema>;
export type LibraryCatalog = z.infer<typeof libraryCatalogSchema>;

export function libraryPageHref(
  entry: LibraryCatalogEntry,
  locale: CountryLanguage,
): string | undefined {
  const { webPage, route } = entry;
  if (!webPage) {
    return undefined;
  }
  const view = webPage.openToolView ? `?view=${encodeURIComponent(route)}` : "";
  return `/${locale}/${webPage.path}${view}`;
}

/** Search offers a record picker for actions that first need a target. */
export function isLibraryEntry(entry: LibraryCatalogEntry): boolean {
  return entry.kind !== "action" || entry.picker === undefined;
}
