import { Fragment, type JSX, type ReactNode } from "react";

import { cn } from "../../../unified-ui/_shared/cn";
import { Div } from "./div";
import { EmptyBlock, type EmptyBlockProps } from "./empty-block";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "./table";

export interface RecordTableProps {
  label: string;
  columns: readonly { id: string; label: string; numeric?: boolean }[];
  rows: readonly {
    id: string;
    cells: Readonly<Record<string, ReactNode>>;
    onOpen?: () => void;
    expanded?: ReactNode;
  }[];
  footer?: Readonly<Record<string, ReactNode>>;
  footerRows?: readonly {
    id: string;
    cells: Readonly<Record<string, ReactNode>>;
  }[];
  /** Render the table at every web width when the owner has no compact view. */
  compact: ReactNode;
  /** Supply only for a loaded empty result, with localized recovery actions. */
  empty?: Pick<EmptyBlockProps, "title" | "message" | "action">;
}

export function RecordTable({
  label,
  columns,
  rows,
  footer,
  footerRows,
  compact,
  empty,
}: RecordTableProps): JSX.Element {
  if (rows.length === 0 && empty) {
    return (
      <EmptyBlock
        size="page"
        className="rounded-lg border bg-card"
        {...empty}
      />
    );
  }

  const totals = footerRows ?? (footer ? [{ id: "total", cells: footer }] : []);
  const hasCompact =
    compact !== null && compact !== undefined && compact !== false;
  const wide = columns.length > 4;
  return (
    <>
      <Div
        className={cn(
          "min-w-0 rounded-lg border bg-card",
          hasCompact && (wide ? "hidden @2xl:block" : "hidden @lg:block"),
        )}
      >
        <Table scrollLabel={label}>
          <TableHeader className="bg-muted/30">
            <TableRow>
              {columns.map(({ id, label: columnLabel, numeric }) => (
                <TableHead
                  key={id}
                  className={cn(
                    "px-3 py-2 align-bottom font-semibold leading-snug text-foreground/80",
                    numeric && "text-right",
                  )}
                >
                  {columnLabel}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <Fragment key={row.id}>
                <TableRow onClick={row.onOpen} className="h-10">
                  {columns.map(({ id, numeric }) => (
                    <TableCell
                      key={id}
                      className={cn(
                        "px-3",
                        numeric
                          ? "whitespace-nowrap text-right tabular-nums"
                          : "max-w-112 [overflow-wrap:anywhere]",
                      )}
                    >
                      {row.cells[id]}
                    </TableCell>
                  ))}
                </TableRow>
                {row.expanded !== null &&
                  row.expanded !== undefined &&
                  row.expanded !== false && (
                    <TableRow>
                      <TableCell
                        colSpan={columns.length}
                        className="bg-muted/20 p-3"
                      >
                        {row.expanded}
                      </TableCell>
                    </TableRow>
                  )}
              </Fragment>
            ))}
          </TableBody>
          {totals.length > 0 && (
            <TableFooter>
              {totals.map((row) => (
                <TableRow key={row.id}>
                  {columns.map((column) => (
                    <TableCell
                      key={column.id}
                      className={cn(
                        "px-3",
                        column.numeric
                          ? "whitespace-nowrap text-right tabular-nums"
                          : "[overflow-wrap:anywhere]",
                      )}
                    >
                      {row.cells[column.id]}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableFooter>
          )}
        </Table>
      </Div>
      {hasCompact && (
        <Div
          className={cn(
            "min-w-0 max-w-full [overflow-wrap:anywhere]",
            wide ? "@2xl:hidden" : "@lg:hidden",
          )}
        >
          {compact}
        </Div>
      )}
    </>
  );
}
