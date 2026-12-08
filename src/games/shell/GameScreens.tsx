"use client";

import Link from "next/link";
import { CheckCircle2, Heart, RotateCcw, Target, Timer, Trophy, XCircle, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { toPercent } from "@/games/lib/format";
import { useUser } from "@/context/UserContext";

export function LivesRow({ lives, max = 3 }: { lives: number; max?: number }) {
  return (
    <div className="flex items-center gap-1.5" role="img" aria-label={`${lives} of ${max} lives remaining`}>
      {Array.from({ length: max }, (_, i) => <Heart key={i} aria-hidden="true" className={cn("size-4 transition-colors", i < lives ? "fill-danger text-danger" : "text-muted-foreground/30")} />)}
    </div>
  );
}

export function StatTile({ label, value, icon: Icon }: {
  label: string;
  value: React.ReactNode;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className="flex min-w-0 flex-col items-center gap-2 rounded-xl border border-border bg-background p-4">
      {Icon && <Icon className="size-4 text-muted-foreground" />}
      <span className="text-2xl font-semibold leading-none tabular-nums">{value}</span>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}

export function TimerBar({ timeLeft, timeLimit }: { timeLeft: number; timeLimit: number }) {
  const pct = toPercent(timeLeft, timeLimit);
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted" role="progressbar" aria-label="Time remaining" aria-valuenow={Math.max(0, timeLeft)} aria-valuemin={0} aria-valuemax={timeLimit}>
      <div className={cn("h-full rounded-full transition-[width] duration-1000 ease-linear", pct > 50 ? "bg-primary" : pct > 20 ? "bg-amber-500" : "bg-danger")} style={{ width: `${pct}%` }} />
    </div>
  );
}

/** Keep space reserved so answer feedback never moves the question. */
export function GameFeedback({ active, correct, message }: { active: boolean; correct: boolean | null; message?: string }) {
  return (
    <div className="min-h-14 w-full" aria-live="polite" aria-atomic="true">
      {active && <div className={cn("flex min-h-14 items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium", correct ? "border-success/30 bg-success/10 text-success" : "border-danger/30 bg-danger/10 text-danger")}>
        {correct ? <CheckCircle2 aria-hidden="true" className="size-4 shrink-0" /> : <XCircle aria-hidden="true" className="size-4 shrink-0" />}
        {message ?? (correct ? "Correct answer. Next round is loading." : "Not quite. Get ready for the next round.")}
      </div>}
    </div>
  );
}

export function GameStartScreen({ title, description, onStart }: { title: string; description: string; onStart: () => void }) {
  return <section className="mx-auto w-full max-w-xl rounded-2xl border border-border bg-card p-6 text-center sm:p-9">
    <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary"><Target aria-hidden="true" className="size-6" /></div>
    <h2 className="mt-5 text-2xl font-semibold tracking-tight">{title}</h2>
    <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-muted-foreground">{description}</p>
    <button type="button" onClick={onStart} className="game-button game-button-primary mt-6 w-full">Start practice</button>
  </section>;
}

export interface GameResultScreenProps {
  score: number;
  scoreLabel?: string;
  title?: string;
  correct?: number;
  wrong?: number;
  levelsCleared?: number;
  bestStreak?: number;
  onRestart: () => void;
  onCheckRank?: () => void;
  saved?: boolean;
  children?: React.ReactNode;
}

export function GameResultScreen({ score, scoreLabel = "Final score", title = "Session complete", correct, wrong, levelsCleared, bestStreak, onRestart, onCheckRank, saved, children }: GameResultScreenProps) {
  const user = useUser() as { isPro?: boolean } | null;
  const showUpsell = !!user && user.isPro === false;
  const attempted = (correct ?? 0) + (wrong ?? 0);
  const hasStats = [correct, wrong, levelsCleared, bestStreak].some((value) => value !== undefined);
  return (
    <section aria-label="Session results" className="mx-auto w-full max-w-2xl rounded-2xl border border-border bg-card p-5 text-center text-card-foreground sm:p-8">
      <div className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary"><Trophy className="size-6" aria-hidden="true" /></div>
      <h2 className="mt-5 text-2xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 text-sm text-muted-foreground">A look at your practice round.</p>
      <p className="mt-7 text-5xl font-semibold tracking-tight tabular-nums">{score}</p>
      <p className="mt-2 text-xs font-medium text-muted-foreground">{scoreLabel}</p>
      {hasStats && <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fit,minmax(110px,1fr))]">
        {correct !== undefined && <StatTile label="Correct" value={correct} icon={Target} />}
        {wrong !== undefined && <StatTile label="Missed" value={wrong} icon={XCircle} />}
        {levelsCleared !== undefined && <StatTile label="Highest level" value={levelsCleared} icon={Timer} />}
        {bestStreak !== undefined && <StatTile label="Best streak" value={bestStreak} icon={Zap} />}
      </div>}
      {attempted > 0 && correct !== undefined && <p className="mt-5 text-sm text-muted-foreground"><span className="font-semibold text-foreground">{toPercent(correct, attempted)}% accuracy</span> across {attempted} attempt{attempted === 1 ? "" : "s"}.</p>}
      {children}
      {showUpsell && <div className="mt-6 rounded-xl border border-primary/20 bg-primary/5 p-4 text-left">
        <p className="text-sm font-semibold text-foreground">Liked that round? Unlock every game.</p>
        <p className="mt-1 text-sm text-muted-foreground">Blync Pro gives you all assessment games, timed rounds and score history from ₹49/month.</p>
        <Link href="/pricing" className="game-button game-button-primary mt-3 inline-flex">See Pro plans</Link>
      </div>}
      <div className="mt-7 grid gap-3 sm:grid-cols-2">
        <button type="button" className="game-button game-button-primary" onClick={onRestart}><RotateCcw aria-hidden="true" className="size-4" />Play again</button>
        {onCheckRank ? <button type="button" onClick={onCheckRank} className="game-button game-button-secondary"><Trophy aria-hidden="true" className="size-4" />Leaderboard</button> : <Link href="/dashboard/leaderboard" className="game-button game-button-secondary"><Trophy aria-hidden="true" className="size-4" />Leaderboard</Link>}
      </div>
      {saved && <p role="status" className="mt-4 text-xs text-muted-foreground">Score saved to the leaderboard.</p>}
    </section>
  );
}
