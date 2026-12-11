interface StartupPhase {
  phase: string;
  startedAt: number;
  endedAt: number | null;
  threadCpuMs: number | null;
}

const STARTUP_WINDOW_SECONDS = 60;
const MAX_PHASES = 64;
const startupPhases: StartupPhase[] = [];

export function startStartupPhase(phase: string): () => void {
  if (process.uptime() > STARTUP_WINDOW_SECONDS) {
    return () => undefined;
  }
  const entry: StartupPhase = {
    phase,
    startedAt: Date.now(),
    endedAt: null,
    threadCpuMs: null,
  };
  const threadCpuStarted = process.threadCpuUsage?.();
  startupPhases.push(entry);
  if (startupPhases.length > MAX_PHASES) {
    startupPhases.shift();
  }
  return () => {
    entry.endedAt = Date.now();
    const cpu = threadCpuStarted
      ? process.threadCpuUsage?.(threadCpuStarted)
      : undefined;
    entry.threadCpuMs = cpu ? Math.round((cpu.user + cpu.system) / 1000) : null;
  };
}

export async function trackStartupPhase<Result>(
  phase: string,
  operation: () => Promise<Result>,
): Promise<Result> {
  const endPhase = startStartupPhase(phase);
  try {
    return await operation();
  } finally {
    endPhase();
  }
}

export function startupPhasesDuring(
  from: number,
  to: number,
):
  | {
      phase: string;
      startedAt: string;
      endedAt: string | null;
      overlapMs: number;
      threadCpuMs: number | null;
    }[]
  | undefined {
  const overlaps = startupPhases
    .filter(
      ({ startedAt, endedAt }) => startedAt <= to && (endedAt ?? to) >= from,
    )
    .map(({ phase, startedAt, endedAt, threadCpuMs }) => ({
      phase,
      startedAt: new Date(startedAt).toISOString(),
      endedAt: endedAt === null ? null : new Date(endedAt).toISOString(),
      overlapMs: Math.min(to, endedAt ?? to) - Math.max(from, startedAt),
      threadCpuMs,
    }));
  return overlaps.length > 0 ? overlaps : undefined;
}
