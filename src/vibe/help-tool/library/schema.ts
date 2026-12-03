import { z } from "zod";

import { endpointUiMetaSchema } from "../../core/definition/ui-metadata";

const jobSchema = endpointUiMetaSchema.shape.job.unwrap();

export const libraryCatalogEntrySchema = z.object({
  route: z.string(),
  aliases: z.array(z.string()).optional(),
  title: z.string(),
  description: z.string(),
  categoryLabel: z.string(),
  kind: endpointUiMetaSchema.shape.kind.unwrap(),
  job: jobSchema,
  scope: endpointUiMetaSchema.shape.scope.unwrap(),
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

/** Search offers a record picker for actions that first need a target. */
export function isLibraryEntry(entry: LibraryCatalogEntry): boolean {
  return entry.kind !== "action" || entry.picker === undefined;
}
