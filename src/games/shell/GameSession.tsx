"use client";

import type { CSSProperties, ReactNode } from "react";
import { Clock3, Flame, Layers3, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import { LivesRow } from "./GameScreens";
import ComboBurst from "./ComboBurst";
import { useRun } from "./RunContext";

export interface SessionProps {
  level?: number | string;
  score?: number;
  timer?: number | string;
  timerLabel?: string;
  lives?: number;
  streak?: number;
  hud?: ReactNode;
  instruction?: string;
  progress?: number;
}

export function GameMetric({ label, value, note, className, icon: Icon }: {
  label: string;
  /** Small text beside the value, such as the score to beat. */
  note?: ReactNode;
  value: ReactNode;
  className?: string;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className={cn("game-metric min-w-0 rounded-xl border border-border bg-card px-3 py-3 text-card-foreground sm:px-4", className)}>
      <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">{Icon && <Icon className="game-metric-icon size-3.5" />}{label}</p>
      <div className="game-metric-value mt-1.5 text-xl font-semibold leading-7 tabular-nums">{value}{note && <span className="game-metric-note ml-2 whitespace-nowrap text-xs font-medium text-muted-foreground">{note}</span>}</div>
    </div>
  );
}

export function SessionHud({ level, score, timer, timerLabel = "Time", lives, streak, hud }: SessionProps) {
  const best = useRun()?.best ?? null;
  const beaten = best !== null && score !== undefined && score > best;
  const hot = streak !== undefined && streak >= 3;
  const metricCount = [level, score, timer, lives, streak].filter((value) => value !== undefined).length;
  return (
    <div className="relative">
    <div className="game-hud" data-metrics={metricCount} style={{ "--game-columns": metricCount || 1 } as CSSProperties} aria-label="Session information">
      {level !== undefined && <GameMetric label="Level" value={level} icon={Layers3} />}
      {score !== undefined && <GameMetric label="Score" value={score} icon={Trophy} note={beaten ? <span className="text-success-ink dark:text-success">New best</span> : best !== null && best > 0 ? `Best ${best}` : undefined} />}
      {timer !== undefined && <GameMetric label={timerLabel} value={<span className="font-mono">{timer}</span>} icon={Clock3} />}
      {lives !== undefined && <GameMetric label="Lives" value={<div className="flex h-7 items-center"><LivesRow lives={lives} /></div>} />}
      {streak !== undefined && <GameMetric label="Streak" value={streak} icon={Flame} className={cn(hot && "game-metric-hot")} />}
      {hud && <div className="col-span-full flex flex-wrap items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm text-muted-foreground">{hud}</div>}
    </div>
    {streak !== undefined && <ComboBurst streak={streak} />}
    </div>
  );
}

export default function GameSession({ children, instruction, progress, ...stats }: SessionProps & { children: ReactNode }) {
  // The results screen repeats the numbers that matter, so the HUD steps aside.
  const finished = useRun()?.finished ?? false;
  const hasStats = !finished && Object.values(stats).some((value) => value !== undefined);
  return (
    <div className="flex w-full min-w-0 flex-col gap-5">
      {hasStats && <SessionHud {...stats} />}
      {!finished && progress !== undefined && <div role="progressbar" aria-label="Session progress" aria-valuenow={Math.max(0, Math.min(100, progress))} aria-valuemin={0} aria-valuemax={100} className="h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary transition-[width] duration-300" style={{ width: `${Math.max(0, Math.min(100, progress))}%` }} /></div>}
      {!finished && instruction && <p className="border-l-2 border-primary pl-3 text-sm leading-6 text-muted-foreground" role="status">{instruction}</p>}
      {children}
    </div>
  );
}
