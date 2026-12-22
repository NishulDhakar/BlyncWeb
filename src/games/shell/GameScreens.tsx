"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Check, CheckCircle2, Heart, RotateCcw, Share2, Star, Target, Trophy, XCircle } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { toPercent } from "@/games/lib/format";
import { useUser } from "@/context/UserContext";
import GameArt from "@/games/art/GameArt";
import { getGame, playHref, relatedGames, seoHref } from "@/games/registry";
import { useRun } from "./RunContext";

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

/** Three stars need a real sample, so a lucky single answer does not earn them. */
function starsFor(accuracy: number, attempted: number) {
  if (accuracy >= 90 && attempted >= 5) return 3;
  if (accuracy >= 70 && attempted >= 3) return 2;
  return accuracy > 0 ? 1 : 0;
}

function verdict(isRecord: boolean, isFirst: boolean, best: number | null, score: number, accuracy: number | null) {
  if (isRecord) return "New personal best";
  if (isFirst) return "First score on the board";
  if (best !== null && best > score) return best - score === 1 ? "One more would have matched your best" : `${best - score} away from your best`;
  if (best !== null && best === score && score > 0) return "You matched your best";
  if (accuracy !== null && accuracy >= 90) return "Sharp round";
  return null;
}

function CountUp({ value }: { value: number }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (reduce || value <= 0) { setShown(value); return; }
    const start = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / 700);
      setShown(Math.round(value * (1 - (1 - t) ** 3)));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value, reduce]);
  return <><span aria-hidden="true">{shown}</span><span className="sr-only">{value}</span></>;
}

function ShareButton({ score, slug }: { score: number; slug: string }) {
  const [copied, setCopied] = useState(false);
  const game = getGame(slug);
  if (!game) return null;
  async function share() {
    if (!game) return;
    const url = `${window.location.origin}${seoHref(game)}`;
    const text = `I scored ${score} in ${game.name} on Blync. Can you beat it?`;
    try {
      if (navigator.share && window.matchMedia("(pointer: coarse)").matches) await navigator.share({ text, url });
      else {
        await navigator.clipboard.writeText(`${text} ${url}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      // The player closed the share sheet, or the browser blocked the clipboard.
    }
  }
  return (
    <button type="button" onClick={share} className="game-button game-button-secondary">
      {copied ? <Check aria-hidden="true" className="size-4" /> : <Share2 aria-hidden="true" className="size-4" />}
      <span aria-live="polite">{copied ? "Copied" : "Challenge a friend"}</span>
    </button>
  );
}

export function GameResultScreen({ score, scoreLabel = "Final score", title = "Session complete", correct, wrong, levelsCleared, bestStreak, onRestart, onCheckRank, saved, children }: GameResultScreenProps) {
  const user = useUser() as { isPro?: boolean } | null;
  const showUpsell = !!user && user.isPro === false;
  const run = useRun();
  const attempted = (correct ?? 0) + (wrong ?? 0);
  const accuracy = attempted > 0 && correct !== undefined ? toPercent(correct, attempted) : null;
  // Stars only where the score is the number of right answers. Elsewhere the
  // right/wrong counts describe one part of the game, not the whole round.
  const stars = accuracy !== null && correct === score ? starsFor(accuracy, attempted) : null;
  const hasStats = [correct, wrong, levelsCleared, bestStreak].some((value) => value !== undefined);

  // Compare against the record as it stood when the round ended.
  const [before] = useState(() => ({ best: run?.best ?? null, rounds: run?.rounds ?? null }));
  const isRecord = before.best !== null && score > before.best;
  const isFirst = before.rounds === 0 && score > 0;
  const message = verdict(isRecord, isFirst, before.best, score, accuracy);

  const commit = run?.commit;
  const setFinished = run?.setFinished;
  useLayoutEffect(() => {
    setFinished?.(true);
    return () => setFinished?.(false);
  }, [setFinished]);
  const committed = useRef(false);
  useEffect(() => {
    if (committed.current) return;
    committed.current = true;
    commit?.(score);
  }, [commit, score]);
  useEffect(() => {
    if (!isRecord) return;
    void import("canvas-confetti").then(({ default: confetti }) => confetti({ particleCount: 110, spread: 75, origin: { y: 0.45 }, disableForReducedMotion: true })).catch(() => {});
  }, [isRecord]);

  const next = run ? relatedGames(run.slug).filter((game) => game.category !== "communication").slice(0, 3) : [];

  return (
    <section aria-label="Session results" className="mx-auto w-full max-w-2xl text-card-foreground">
      <div className="rounded-2xl border border-border bg-card p-5 text-center sm:p-8">
        <p className="text-sm font-semibold text-muted-foreground">{title}</p>
        {stars !== null && (
          <div role="img" aria-label={`${stars} of 3 stars`} className="mt-4 flex items-end justify-center gap-2">
            {[0, 1, 2].map((i) => (
              <motion.span key={i} initial={{ opacity: 0, scale: 0.3, rotate: -25 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 0.15 + i * 0.16, type: "spring", stiffness: 380, damping: 16 }}>
                <Star aria-hidden="true" className={cn(i === 1 ? "size-12" : "size-9", i < stars ? "fill-arcade text-arcade-ink dark:text-arcade" : "fill-muted text-border")} strokeWidth={1.5} />
              </motion.span>
            ))}
          </div>
        )}
        <p className="mt-3 font-heading text-7xl font-bold tracking-tight tabular-nums"><CountUp value={score} /></p>
        <p className="mt-1 text-sm text-muted-foreground">{scoreLabel}{accuracy !== null && correct === score && <>, <span className="font-semibold text-foreground">{accuracy}% accuracy</span></>}</p>
        {message && <p className={cn("mx-auto mt-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold", isRecord || isFirst ? "bg-success/15 text-success-ink dark:text-success" : "bg-muted text-foreground")}>{(isRecord || isFirst) && <Trophy aria-hidden="true" className="size-4" />}{message}</p>}
        {hasStats && <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-[repeat(auto-fit,minmax(100px,1fr))]">
          {correct !== undefined && <StatTile label="Correct" value={correct} />}
          {wrong !== undefined && <StatTile label="Missed" value={wrong} />}
          {levelsCleared !== undefined && <StatTile label="Highest level" value={levelsCleared} />}
          {bestStreak !== undefined && <StatTile label="Best streak" value={bestStreak} />}
        </div>}
        {children}
        {/* A single primary action: play again. */}
        <button type="button" className="game-button game-button-primary mt-7 w-full" onClick={onRestart}><RotateCcw aria-hidden="true" className="size-4" />{before.best !== null && score < before.best ? `Play again and beat ${before.best}` : "Play again"}</button>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {run && <ShareButton score={score} slug={run.slug} />}
          {onCheckRank
            ? <button type="button" onClick={onCheckRank} className="game-button game-button-secondary"><Trophy aria-hidden="true" className="size-4" />See the leaderboard</button>
            : <Link href="/dashboard/leaderboard" className="game-button game-button-secondary"><Trophy aria-hidden="true" className="size-4" />See the leaderboard</Link>}
        </div>
        {saved && <p role="status" className="mt-3 text-xs text-muted-foreground">Score saved to the leaderboard.</p>}
      </div>

      {next.length > 0 && (
        <div className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-heading text-lg font-bold">{showUpsell ? "Ready for the other games?" : "Play next"}</h2>
              {showUpsell && <p className="mt-0.5 text-sm text-muted-foreground">Blync Pro unlocks every assessment game: ₹49/month, or ₹199 for 6 months.</p>}
            </div>
            {showUpsell && <Link href="/pricing" className="game-button game-button-secondary shrink-0">See Pro plans</Link>}
          </div>
          <ul className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
            {next.map((game) => (
              <li key={game.slug}>
                <Link href={playHref(game)} className="group block h-full overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary">
                  <GameArt slug={game.slug} />
                  <span className="block px-2.5 py-2.5 text-xs font-semibold leading-5 sm:px-3 sm:text-sm">{game.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
