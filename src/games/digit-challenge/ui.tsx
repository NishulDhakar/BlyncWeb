"use client";

import { GameFeedback, QuestionTimer } from "@/games/shell/GameScreens";
import { useKeyShortcuts } from "@/games/hooks/useKeyShortcuts";

import { useEffect, useRef } from "react";
import { DigitProblem } from "./logic";
import ResultCard from "@/components/common/Result";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Delete } from "lucide-react";
import { cn } from "@/lib/utils";
import { useGameSounds } from "@/lib/useGameSounds";

interface Props {
  problem: DigitProblem | null;
  userDigits: number[];
  timeLeft: number;
  timeLimit: number;
  sessionTime: number;
  isAnswered: boolean;
  isCorrect: boolean | null;
  correctCount: number;
  wrongCount: number;
  gameStatus: "playing" | "results";
  handleDigitClick: (d: number) => void;
  handleDelete: () => void;
  handleSubmit: () => void;
  resetGame: () => void;
}

export default function DigitChallengeUI({
  problem,
  userDigits,
  timeLeft,
  timeLimit,
  isAnswered,
  isCorrect,
  correctCount,
  wrongCount,
  gameStatus,
  handleDigitClick,
  handleDelete,
  handleSubmit,
  resetGame,
}: Props) {
  const router = useRouter();
  const { play } = useGameSounds();
  const prevAnswered = useRef(false);
  const prevStatus = useRef(gameStatus);
  const prevTime = useRef(timeLeft);

  useEffect(() => {
    if (isAnswered && !prevAnswered.current) play(isCorrect ? 'correct' : 'wrong');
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

  // Keyboard: 1-9 enter a digit, Backspace deletes, Enter submits.
  useKeyShortcuts((event) => {
    if (!problem || isAnswered || gameStatus !== "playing") return;
    if (/^[1-9]$/.test(event.key)) { play("keypress"); handleDigitClick(Number(event.key)); }
    else if (event.key === "Backspace") { play("keypress"); handleDelete(); }
    else if (event.key === "Enter" && userDigits.length === problem.blanks) { event.preventDefault(); play("submit"); handleSubmit(); }
  });

  if (!problem) return null;

  if (gameStatus === "results") {
    return (
      <div className="flex w-full items-center justify-center">
        <ResultCard
          correct={correctCount}
          wrong={wrongCount}
          resetGame={resetGame}
          onCheckRank={() => router.push("/dashboard/leaderboard")}
        />
      </div>
    );
  }

  const used = new Set(userDigits);

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <>
        {/* ── Answer feedback ── */}
        <GameFeedback active={isAnswered} correct={isCorrect} />

        <motion.div
          key={problem.target}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" as const }}
          className="w-full max-w-sm"
        >
          {/* ── Per-question clock ── */}
          <div className="mb-4"><QuestionTimer timeLeft={timeLeft} timeLimit={timeLimit} warnAt={8} /></div>

          {/* ── Main card ── */}
          <div className={cn(
            "rounded-2xl border bg-card transition-colors duration-300",
            isAnswered
              ? isCorrect ? "border-emerald-500/40" : "border-rose-500/40"
              : "border-border/50"
          )}>
            <div className="p-6 space-y-6">
            {/* Equation with blanks */}
            <div className="text-center space-y-1.5">
              <div className="flex items-center justify-center gap-2 flex-wrap">
                {problem.tokens.map((t, i) => {
                  if (t === "_") {
                    const blankIndex =
                      problem.tokens.slice(0, i + 1).filter((x) => x === "_").length - 1;
                    const val = userDigits[blankIndex];
                    return (
                      <div
                        key={i}
                        className={cn(
                          "w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center font-mono text-xl font-bold border-2 transition-colors",
                          val !== undefined
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border/60 bg-muted/40 text-muted-foreground"
                        )}
                      >
                        {val ?? ""}
                      </div>
                    );
                  }
                  return (
                    <span key={i} className="text-xl font-semibold text-foreground/80">
                      {t}
                    </span>
                  );
                })}
                <span className="text-xl font-semibold text-foreground/60">=</span>
                <span className="text-xl font-bold text-primary">{problem.target}</span>
              </div>
              <p className="text-xs text-muted-foreground">Use each digit only once</p>
            </div>

            {/* Keypad */}
            <div className="grid grid-cols-3 gap-2.5">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => {
                const disabled = used.has(n) || isAnswered;
                return (
                  <motion.button
                    key={n}
                    whileHover={!disabled ? { scale: 1.04 } : {}}
                    whileTap={!disabled ? { scale: 0.96 } : {}}
                    disabled={disabled}
                    onClick={() => { play('keypress'); handleDigitClick(n); }}
                    className={cn(
                      "h-13 rounded-xl font-mono text-lg font-bold border transition-all duration-150",
                      disabled
                        ? "bg-muted/30 border-border/30 text-muted-foreground/60 line-through cursor-not-allowed"
                        : "bg-muted/40 border-border/50 text-foreground hover:border-primary/50 hover:bg-primary/5 cursor-pointer"
                    )}
                  >
                    {n}
                  </motion.button>
                );
              })}
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-2.5">
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => { play('keypress'); handleDelete(); }}
                disabled={isAnswered || userDigits.length === 0}
                className={cn(
                  "h-11 rounded-xl flex items-center justify-center gap-2 text-sm font-semibold border transition-all",
                  isAnswered || userDigits.length === 0
                    ? "bg-muted/30 border-border/30 text-muted-foreground/70 cursor-not-allowed"
                    : "bg-rose-500/10 border-rose-500/30 text-danger hover:bg-rose-500/20 cursor-pointer"
                )}
              >
                <Delete className="w-4 h-4" /> Delete
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => { play('submit'); handleSubmit(); }}
                disabled={isAnswered || userDigits.length !== problem.blanks}
                className={cn(
                  "h-11 rounded-xl text-sm font-semibold border transition-all",
                  isAnswered || userDigits.length !== problem.blanks
                    ? "bg-muted/30 border-border/30 text-muted-foreground/70 cursor-not-allowed"
                    : "bg-primary text-primary-foreground border-primary hover:bg-primary/90 cursor-pointer"
                )}
              >
                Submit
              </motion.button>
            </div>
          </div>
        </div>
        </motion.div>
      </>
    </div>
  );
}
