import { DetailField, DetailGrid } from "next-vibe/ui/components/detail-grid";
import { SectionGroup } from "next-vibe/ui/components/section-group";
import type { JSX } from "react";

interface RecordTimelineEvent {
  id: string;
  label: string;
  date: string;
}

export function RecordTimeline({
  title,
  events,
}: {
  title: string;
  events: readonly RecordTimelineEvent[];
}): JSX.Element | null {
  return events.length > 0 ? (
    <SectionGroup title={title}>
      <DetailGrid columns={2}>
        {events.map(({ id, label, date }) => (
          <DetailField key={id} label={label} value={date} />
        ))}
      </DetailGrid>
    </SectionGroup>
  ) : null;
}
