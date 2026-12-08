'use client';

import { GameFeedback, TimerBar } from "@/games/shell/GameScreens";

import React, { useEffect, useRef } from "react";
import { SwitchPuzzle } from "./logic";
import ResultCard from "@/components/common/Result";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useGameSounds } from "@/lib/useGameSounds";

function SymbolGroup({ label, symbols, muted = false }: { label: string; symbols: readonly string[]; muted?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{label}</span>
      <div className="flex gap-0.5 sm:gap-1">
        {symbols.map((symbol, i) => (
          <span key={i} className={cn("flex h-10 w-7 items-center justify-center rounded-md font-mono text-base font-bold sm:h-12 sm:w-10 sm:rounded-lg sm:text-xl", muted ? "bg-accent text-accent-foreground" : "bg-muted text-foreground")}>
            {symbol}
          </span>
        ))}
      </div>
    </div>
  );
}

function Arrow() {
  return <ArrowRight aria-hidden="true" className="mb-3 hidden size-4 shrink-0 text-muted-foreground sm:block" />;
}

interface Props {
  puzzle: SwitchPuzzle | null;
  isAnswered: boolean;
  isCorrect: boolean | null;
  selected: string | null;
  handleSelect: (op: string) => void;
  timeLeft: number;
  /** Seconds allowed per question, for the timer bar. */
  timeLimit: number;
  gameStatus: "playing" | "results";
  correct: number;
  resetGame: () => void;
  wrong: number;
}

const SwitchChallengeUI: React.FC<Props> = ({
  puzzle,
  isAnswered,
  isCorrect,
  selected,
  handleSelect,
  timeLeft,
  timeLimit,
  gameStatus,
  correct,
  resetGame,
  wrong,
}) => {
  const router = useRouter();
  const { play } = useGameSounds();
  const prevAnswered = useRef(false);
  const prevStatus = useRef(gameStatus);
  const prevTime = useRef(timeLeft);

  useEffect(() => {
    if (isAnswered && !prevAnswered.current) {
      play(isCorrect ? 'correct' : 'wrong');
    }
    prevAnswered.current = isAnswered;
  }, [isAnswered, isCorrect, play]);

  useEffect(() => {
    if (gameStatus === 'results' && prevStatus.current !== 'results') play('gameOver');
    prevStatus.current = gameStatus;
  }, [gameStatus, play]);

  useEffect(() => {
    if (timeLeft <= 5 && timeLeft > 0 && timeLeft < prevTime.current) play('tick');
    prevTime.current = timeLeft;
  }, [timeLeft, play]);

  if (!puzzle) return null;

  return (
    <div className="flex w-full flex-col items-center gap-4">
      {gameStatus === "results" ? (
        <ResultCard
          correct={correct}
          wrong={wrong}
          resetGame={resetGame}
          onCheckRank={() => router.push("/dashboard/leaderboard")}
        />
      ) : (
        <motion.div
          key={puzzle.input.join("") + puzzle.output.join("")}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" as const }}
          className="flex w-full max-w-xl flex-col gap-5"
        >
          {/* ── Per-question clock: one bar, the seconds beside it ── */}
          <div className="flex items-center gap-3">
            <div className="flex-1"><TimerBar timeLeft={timeLeft} timeLimit={timeLimit} /></div>
            <span className={cn("w-10 text-right font-mono text-sm font-semibold tabular-nums", timeLeft <= 5 ? "text-danger" : "text-muted-foreground")}>
              {timeLeft}s
            </span>
          </div>

          {/* ── The puzzle: input → operator(s) → output ── */}
          <div className={cn(
            "rounded-2xl border-2 bg-card px-3 py-5 transition-colors duration-300 sm:p-8",
            isAnswered ? (isCorrect ? "border-success" : "border-danger") : "border-border"
          )}>
            <div className="flex flex-wrap items-end justify-center gap-x-1.5 gap-y-3 sm:gap-3">
              <SymbolGroup label="Input" symbols={puzzle.input} />
              <Arrow />
              {puzzle.layers === 2 && (
                <>
                  <SymbolGroup label="Operator 1" symbols={puzzle.operators[0].map(String)} muted />
                  <Arrow />
                </>
              )}
              <div className="flex flex-col items-center gap-1.5">
                <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{puzzle.layers === 2 ? "Op 2" : "Op"}<span className="hidden sm:inline">erator</span></span>
                <span className="flex h-10 w-9 items-center justify-center rounded-md border-2 border-dashed border-primary/60 font-mono text-lg font-bold text-primary sm:h-12 sm:w-14 sm:rounded-lg sm:text-xl">?</span>
              </div>
              <Arrow />
              <SymbolGroup label="Output" symbols={puzzle.output} />
            </div>

            <p className="mt-6 text-center text-sm font-medium text-muted-foreground">
              Pick the operator that turns the input into the output.
            </p>

            {/* ── Answer options ── */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              {puzzle.options.map((op) => {
                const isSelected = selected === op;
                const isAnswer = op === puzzle.answer;
                return (
                  <motion.button
                    key={op}
                    type="button"
                    whileTap={!isAnswered ? { scale: 0.97 } : {}}
                    onClick={() => handleSelect(op)}
                    disabled={isAnswered}
                    className={cn(
                      "h-14 rounded-xl border-2 font-mono text-lg font-bold tracking-[0.2em] transition-colors duration-200 sm:text-xl sm:tracking-[0.3em] md:h-16",
                      isAnswered && isSelected
                        ? isCorrect
                          ? "border-success bg-success/15 text-success-ink dark:text-success"
                          : "border-danger bg-danger/15 text-danger-ink dark:text-danger"
                        : isAnswered && isAnswer
                          ? "border-success/60 text-foreground"
                          : isAnswered
                            ? "border-transparent bg-muted/40 text-foreground/30"
                            : "border-border bg-muted/40 text-foreground hover:border-primary hover:bg-accent cursor-pointer"
                    )}
                  >
                    {op}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* ── Answer feedback (space reserved, so nothing jumps) ── */}
          <GameFeedback
            active={isAnswered}
            correct={isCorrect}
            message={isAnswered ? (isCorrect ? "Correct. Next round loading." : selected ? `Not quite. The answer was ${puzzle.answer}.` : `Time is up. The answer was ${puzzle.answer}.`) : undefined}
          />
        </motion.div>
      )}
    </div>
  );
};

export default SwitchChallengeUI;
