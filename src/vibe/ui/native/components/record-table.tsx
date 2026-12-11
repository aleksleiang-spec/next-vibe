import type { JSX } from "react";

import type { RecordTableProps } from "../../web/components/record-table";
import { EmptyBlock } from "./empty-block";

export type { RecordTableProps } from "../../web/components/record-table";

export function RecordTable({
  compact,
  empty,
  rows,
}: RecordTableProps): JSX.Element {
  if (rows.length === 0 && empty) {
    return <EmptyBlock size="page" {...empty} />;
  }
  return <>{compact}</>;
}
