'use client';

import { GameFeedback, QuestionTimer } from "@/games/shell/GameScreens";
import { useKeyShortcuts } from "@/games/hooks/useKeyShortcuts";

import React, { useEffect, useRef } from "react";
import { Puzzle, Symbol as GameSymbol } from "@/types/game";
import ResultCard from "@/components/common/Result";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useGameSounds } from "@/lib/useGameSounds";

interface DeductiveChallengeUIProps {
  puzzle: Puzzle | null;
  isAnswered: boolean;
  isCorrect: boolean | null;
  selected: GameSymbol | null;
  handleSelect: (symbol: GameSymbol) => void;
  timeLeft: number;
  timeLimit: number;
  gameStatus: 'playing' | 'results';
  correct: number;
  wrong: number;
  resetGame: () => void;
  level: number;
}

const DeductiveChallengeUI: React.FC<DeductiveChallengeUIProps> = ({
  puzzle,
  isAnswered,
  isCorrect,
  selected,
  handleSelect,
  timeLeft,
  timeLimit,
  gameStatus,
  correct,
  wrong,
  resetGame,
}) => {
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

  // 1-4 pick the options in order, for keyboard players.
  useKeyShortcuts((event) => {
    if (!puzzle || isAnswered || gameStatus !== "playing") return;
    const option = puzzle.options[Number(event.key) - 1];
    if (option) handleSelect(option);
  });

  const isTargetCell = (r: number, c: number) =>
    puzzle && puzzle.targetCell.row === r && puzzle.targetCell.col === c;
  const isDistractorCell = (r: number, c: number) =>
    puzzle &&
    puzzle.emptyCells.some((cell: { row: number; col: number }) => cell.row === r && cell.col === c) &&
    !isTargetCell(r, c);

  return (
    <>
      {gameStatus === "results" ? (
        <ResultCard
          correct={correct}
          wrong={wrong}
          resetGame={resetGame}
          onCheckRank={() => router.push("/dashboard/leaderboard")}
        />
      ) : (
        <>
          {/* ── Answer feedback ── */}
          <GameFeedback active={isAnswered} correct={isCorrect} />

          <motion.div
            key={puzzle?.targetCell.row}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" as const }}
            className="w-full max-w-lg mx-auto"
          >
            {/* ── Per-question clock ── */}
            <div className="mb-4"><QuestionTimer timeLeft={timeLeft} timeLimit={timeLimit} /></div>

            {/* ── Main card ── */}
            <div className={cn(
              "rounded-2xl border bg-card transition-colors duration-300",
              isAnswered
                ? isCorrect ? "border-emerald-500/40" : "border-rose-500/40"
                : "border-border/50"
            )}>
              <div className="p-6 md:p-8 space-y-6">
              {/* Prompt */}
              <div className="text-center">
                <h3 className="text-base font-semibold text-foreground">Find the Missing Symbol</h3>
                <p className="text-sm text-muted-foreground mt-1">Analyze the pattern and choose the correct option</p>
              </div>

              {/* Puzzle grid */}
              {puzzle && (
                <div className="flex justify-center">
                  <div
                    className="grid gap-2 p-4 rounded-xl bg-muted/30 border border-border/40"
                    style={{ gridTemplateColumns: `repeat(${puzzle.grid.length}, 1fr)` }}
                  >
                    {puzzle.grid.map((row, rIdx) =>
                      row.map((cell, cIdx) => {
                        if (isTargetCell(rIdx, cIdx)) {
                          return (
                            <div
                              key={`${rIdx}-${cIdx}`}
                              className="w-11 h-11 md:w-13 md:h-13 flex items-center justify-center rounded-lg border-2 border-primary bg-primary/10 text-primary text-xl font-bold"
                            >
                              {isAnswered ? puzzle.answer : "?"}
                            </div>
                          );
                        }
                        if (isDistractorCell(rIdx, cIdx)) {
                          return (
                            <div
                              key={`${rIdx}-${cIdx}`}
                              className="w-11 h-11 md:w-13 md:h-13 rounded-lg bg-muted/50"
                            />
                          );
                        }
                        return (
                          <div
                            key={`${rIdx}-${cIdx}`}
                            className="w-11 h-11 md:w-13 md:h-13 flex items-center justify-center rounded-lg bg-muted/40 border border-border/40 text-lg font-semibold"
                          >
                            {cell}
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              )}

              {/* Options */}
              {puzzle && (
                <div className="grid grid-cols-2 gap-3">
                  {puzzle.options.map((option, idx) => {
                    const isSelected = selected === option;
                    const showResult = isAnswered && isSelected;
                    const showAnswer = isAnswered && !isSelected && option === puzzle.answer;

                    return (
                      <motion.button
                        key={`${option}-${idx}`}
                        whileHover={!isAnswered ? { scale: 1.02 } : {}}
                        whileTap={!isAnswered ? { scale: 0.97 } : {}}
                        onClick={() => handleSelect(option)}
                        disabled={isAnswered}
                        className={cn(
                          "relative h-14 rounded-xl text-xl font-bold border-2 transition-all duration-200",
                          showResult
                            ? isCorrect
                              ? "bg-emerald-500/15 border-emerald-500 text-success"
                              : "bg-rose-500/15 border-rose-500 text-danger"
                            : showAnswer
                              ? "bg-emerald-500/10 border-emerald-500/60 text-success"
                            : isAnswered
                              ? "bg-muted/30 border-transparent text-muted-foreground/60 cursor-default"
                              : "bg-muted/40 border-border/50 text-foreground hover:border-primary/50 hover:bg-primary/5 cursor-pointer"
                        )}
                      >
                        {option}
                        <kbd aria-hidden="true" className="pointer-events-none absolute left-2 top-1.5 hidden font-sans text-[10px] font-semibold text-muted-foreground/70 md:block">{idx + 1}</kbd>
                      </motion.button>
                    );
                  })}
                </div>
              )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </>
  );
};

export default DeductiveChallengeUI;
