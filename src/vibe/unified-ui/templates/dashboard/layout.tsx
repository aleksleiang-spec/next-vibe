import { P } from "next-vibe/ui/components/typography";
import { WidgetHeader } from "next-vibe/ui/components/widget-header";
import { WidgetShell } from "next-vibe/ui/components/widget-shell";
import type { JSX, ReactNode } from "react";

export interface DashboardLayoutProps {
  title: string;
  answer?: string;
  scope: string;
  backButton?: ReactNode;
  actions?: ReactNode;
  controls?: ReactNode;
  measures?: ReactNode;
  children?: ReactNode;
}

/** Present the current answer and its scope before the underlying evidence. */
export function DashboardLayout({
  title,
  answer,
  scope,
  backButton,
  actions,
  controls,
  measures,
  children,
}: DashboardLayoutProps): JSX.Element {
  return (
    <WidgetShell className="min-w-0">
      <WidgetHeader
        title={title}
        size="page"
        border={false}
        subtitle={answer}
        backButton={backButton}
        actions={actions}
      />
      <P className="text-sm text-muted-foreground">{scope}</P>
      {controls}
      {measures}
      {children}
    </WidgetShell>
  );
}
