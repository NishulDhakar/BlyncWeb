"use client";

import Link from "next/link";
import { CheckCircle2, Heart, RotateCcw, Target, Trophy, XCircle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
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
    <div className="flex min-w-0 flex-col items-center gap-1.5 rounded-xl bg-muted p-3">
      {Icon && <Icon className="size-4 text-muted-foreground" />}
      <span className="text-xl font-semibold leading-none tabular-nums">{value}</span>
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

/**
 * Per-question countdown: a bar that drains and the seconds beside it.
 * Turns red (and the number gets heavier) for the last few seconds.
 */
export function QuestionTimer({ timeLeft, timeLimit, warnAt = 5 }: { timeLeft: number; timeLimit: number; warnAt?: number }) {
  const low = timeLeft <= warnAt;
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1"><TimerBar timeLeft={timeLeft} timeLimit={timeLimit} /></div>
      <span className={cn("w-10 text-right font-mono text-base tabular-nums transition-colors", low ? "font-bold text-danger" : "font-semibold text-muted-foreground")}>
        {Math.max(0, timeLeft)}s
      </span>
    </div>
  );
}

/** Keep space reserved so answer feedback never moves the question. */
export function GameFeedback({ active, correct, message }: { active: boolean; correct: boolean | null; message?: string }) {
  return (
    <div className="min-h-14 w-full" aria-live="polite" aria-atomic="true">
      <AnimatePresence>
        {active && (
          <motion.div
            key={correct ? "right" : "wrong"}
            initial={{ opacity: 0, scale: 0.94, y: 6 }}
            animate={correct ? { opacity: 1, scale: 1, y: 0 } : { opacity: 1, scale: 1, y: 0, x: [0, -7, 7, -4, 4, 0] }}
            transition={correct ? { type: "spring", stiffness: 420, damping: 22 } : { duration: 0.4 }}
            className={cn("flex min-h-14 items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold", correct ? "border-success/40 bg-success/10 text-success-ink dark:text-success" : "border-danger/40 bg-danger/10 text-danger-ink dark:text-danger")}
          >
            {correct ? <CheckCircle2 aria-hidden="true" className="size-5 shrink-0" /> : <XCircle aria-hidden="true" className="size-5 shrink-0" />}
            {message ?? (correct ? "Correct. Next round is loading." : "Not quite. Get ready for the next round.")}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * The strip above a question. While you are answering it is the countdown; the
 * moment you answer it becomes the verdict, so feedback never needs its own
 * reserved gap and the answer controls stay near the top on phones.
 */
export function QuestionStatus({ timeLeft, timeLimit, warnAt = 5, isAnswered, isCorrect, message }: {
  timeLeft: number;
  timeLimit: number;
  warnAt?: number;
  isAnswered: boolean;
  isCorrect: boolean | null;
  message?: string;
}) {
  return (
    <div className="flex min-h-14 w-full items-center">
      {isAnswered
        ? <GameFeedback active correct={isCorrect} message={message} />
        : <div className="w-full"><QuestionTimer timeLeft={timeLeft} timeLimit={timeLimit} warnAt={warnAt} /></div>}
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
  const accuracy = attempted > 0 && correct !== undefined ? toPercent(correct, attempted) : null;
  const hasStats = [correct, wrong, levelsCleared, bestStreak].some((value) => value !== undefined);
  const rankClass = "inline-flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground";
  return (
    <section aria-label="Session results" className="mx-auto w-full max-w-xl rounded-2xl border border-border bg-card p-5 text-center text-card-foreground sm:p-8">
      <p className="text-sm font-semibold text-muted-foreground">{title}</p>
      {/* One number to remember: the score. Everything else supports it. */}
      <p className="mt-3 font-heading text-6xl font-bold tracking-tight tabular-nums">{score}</p>
      <p className="mt-1 text-sm text-muted-foreground">{scoreLabel}{accuracy !== null && <> · <span className="font-semibold text-foreground">{accuracy}% accuracy</span></>}</p>
      {hasStats && <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-[repeat(auto-fit,minmax(100px,1fr))]">
        {correct !== undefined && <StatTile label="Correct" value={correct} />}
        {wrong !== undefined && <StatTile label="Missed" value={wrong} />}
        {levelsCleared !== undefined && <StatTile label="Highest level" value={levelsCleared} />}
        {bestStreak !== undefined && <StatTile label="Best streak" value={bestStreak} />}
      </div>}
      {children}
      {/* A single primary action: play again. */}
      <button type="button" className="game-button game-button-primary mt-7 w-full" onClick={onRestart}><RotateCcw aria-hidden="true" className="size-4" />Play again</button>
      {onCheckRank
        ? <button type="button" onClick={onCheckRank} className={cn(rankClass, "mt-1 w-full")}><Trophy aria-hidden="true" className="size-4" />See the leaderboard</button>
        : <Link href="/dashboard/leaderboard" className={cn(rankClass, "mt-1 w-full")}><Trophy aria-hidden="true" className="size-4" />See the leaderboard</Link>}
      {saved && <p role="status" className="mt-1 text-xs text-muted-foreground">Score saved to the leaderboard.</p>}
      {showUpsell && <div className="mt-6 flex flex-col items-start gap-3 border-t border-border pt-6 text-left sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-foreground">Ready for the other games?</p>
          <p className="mt-0.5 text-sm text-muted-foreground">Blync Pro unlocks Grid, Digit, Motion and every other assessment game: ₹49/month, or ₹199 for 6 months.</p>
        </div>
        <Link href="/pricing" className="game-button game-button-secondary shrink-0">See Pro plans</Link>
      </div>}
    </section>
  );
}
