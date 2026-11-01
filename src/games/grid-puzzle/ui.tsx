"use client";

import GameSession from "@/games/shell/GameSession";
import { GameResultScreen } from "@/games/shell/GameScreens";

import { CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { GridDot, GridPhase, SymmetryChallenge } from "./logic";

type Props = {
  phase: GridPhase;
  level: number;
  lives: number;
  score: number;
  dots: GridDot[];
  memoryDotIds: number[];
  blinkDotId: number | null;
  currentDotIndex: number;
  dotsToRemember: number;
  symmetryChallenge: SymmetryChallenge | null;
  symmetryTimeLeft: number;
  symmetryTimeMax: number;
  symmetryAnswered: boolean;
  lastSymmetryCorrect: boolean | null;
  recallClicks: number[];
  recallShake: boolean;
  symCorrect: number;
  symWrong: number;
  streak: number;
  highestLevel: number;
  onAnswer: (isSymmetric: boolean) => void;
  onDotClick: (dotId: number) => void;
  onReset: () => void;
};

function DotField({
  dots,
  blinkDotId,
  recallClicks,
  phase,
  onDotClick,
  shake,
}: {
  dots: GridDot[];
  blinkDotId: number | null;
  recallClicks: number[];
  phase: GridPhase;
  onDotClick: (id: number) => void;
  shake: boolean;
}) {
  const clickedIds = new Set(recallClicks);
  const isRecall = phase === "recall";

  return (
    <div
      className={cn(
        "relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border bg-card shadow-sm",
        "bg-[linear-gradient(rgba(244,160,29,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(244,160,29,0.08)_1px,transparent_1px)] bg-[size:34px_34px]",
        shake && "animate-[grid-shake_0.38s_ease-in-out]"
      )}
    >
      {dots.map((dot) => {
        const isBlinking = dot.id === blinkDotId;
        const recallIndex = recallClicks.indexOf(dot.id);
        const isClicked = clickedIds.has(dot.id);
        const isClickable = isRecall && !isClicked;

        return (
          <button
            key={dot.id}
            type="button"
            disabled={!isClickable}
            onClick={() => isClickable && onDotClick(dot.id)}
            className={cn(
              "absolute flex aspect-square w-[clamp(18px,3.8vw,30px)] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 text-[10px] font-black transition-all duration-200",
              isBlinking &&
                "animate-pulse border-arcade/60 bg-arcade text-black",
              isClicked && "border-success bg-success text-black",
              isClickable && !isClicked && "border-foreground/35 bg-foreground/25 hover:scale-110 hover:bg-primary",
              !isClickable && !isBlinking && !isClicked && "border-border bg-muted"
            )}
            style={{ left: `${dot.x}%`, top: `${dot.y}%` }}
            aria-label={isRecall ? `Dot ${dot.id}` : "Memory dot"}
          >
            {isClicked ? recallIndex + 1 : ""}
          </button>
        );
      })}
    </div>
  );
}

function GridPattern({ grid }: { grid: boolean[][] }) {
  const size = grid.length;

  return (
    <div
      className="grid rounded-xl border border-border bg-card p-2 shadow-sm"
      style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`, gap: 4 }}
    >
      {grid.map((row, rowIndex) =>
        row.map((filled, colIndex) => (
          <div
            key={`${rowIndex}-${colIndex}`}
            className={cn(
              "size-6 rounded-[3px] border border-border sm:size-8",
              filled ? "bg-arcade shadow-[0_0_10px_rgba(255,197,22,0.35)]" : "bg-muted"
            )}
          />
        ))
      )}
    </div>
  );
}

function GameShell({
  children,
  phaseLabel,
  lives,
  level,
  score,
  streak,
}: {
  children: React.ReactNode;
  phaseLabel: string;
  lives: number;
  level: number;
  score: number;
  streak: number;
}) {
  return <GameSession level={level} score={score} lives={lives} streak={streak} instruction={phaseLabel}>{children}</GameSession>;
}

export default function GridChallangeUi({
  phase,
  level,
  lives,
  score,
  dots,
  blinkDotId,
  currentDotIndex,
  dotsToRemember,
  symmetryChallenge,
  symmetryTimeLeft,
  symmetryTimeMax,
  symmetryAnswered,
  lastSymmetryCorrect,
  recallClicks,
  recallShake,
  symCorrect,
  symWrong,
  streak,
  highestLevel,
  onAnswer,
  onDotClick,
  onReset,
}: Props) {

  if (phase === "results") {
    return (
      <GameShell
        phaseLabel="Run complete"
        lives={lives}
        level={level}
        score={score}
        streak={streak}
      >
        <GameResultScreen score={score} correct={symCorrect} wrong={symWrong} levelsCleared={highestLevel} onRestart={onReset}><p className="mt-3 text-xs text-muted-foreground">Correct and missed counts refer to symmetry answers.</p></GameResultScreen>
      </GameShell>
    );
  }

  if (phase === "symmetry" && symmetryChallenge) {
    const progress = Math.max(0, symmetryTimeLeft / symmetryTimeMax);

    return (
      <GameShell
        phaseLabel={`Symmetry Challenge - Dot ${Math.min(currentDotIndex + 1, dotsToRemember)} of ${dotsToRemember}`}
        lives={lives}
        level={level}
        score={score}
        streak={streak}
      >
        <section className="mx-auto w-full max-w-3xl rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
          <div className="h-3 overflow-hidden rounded-full border-2 border-border bg-muted">
            <div
              className={cn(
                "h-full transition-all duration-500",
                progress > 0.5 ? "bg-success" : progress > 0.25 ? "bg-arcade" : "bg-danger"
              )}
              style={{ width: `${progress * 100}%` }}
            />
          </div>
          <div className="mt-4 flex items-center justify-between gap-3">
            <p className="font-inter text-xs font-bold uppercase tracking-wide text-muted-foreground">
              Mirror test
            </p>
            <p className="font-heading text-3xl leading-none text-primary">{symmetryTimeLeft}s</p>
          </div>
          <p className="mt-2 text-center font-inter text-sm font-semibold text-muted-foreground">
            {symmetryChallenge.label}
          </p>
          <div className="mt-5 flex items-center justify-center gap-4 sm:gap-8">
            <GridPattern grid={symmetryChallenge.gridA} />
            <span className="font-heading text-2xl leading-none text-muted-foreground/45">VS</span>
            <GridPattern grid={symmetryChallenge.gridB} />
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <Button
              type="button"
              onClick={() => onAnswer(true)}
              disabled={symmetryAnswered}
              className="h-12 rounded-lg border-2 border-success-ink bg-success font-heading text-2xl text-black hover:bg-success-ink"
            >
              Symmetric
            </Button>
            <Button
              type="button"
              onClick={() => onAnswer(false)}
              disabled={symmetryAnswered}
              className="h-12 rounded-lg border-2 border-danger-ink bg-danger font-heading text-2xl text-black hover:bg-danger"
            >
              Not Symmetric
            </Button>
          </div>
          {symmetryAnswered && lastSymmetryCorrect !== null && (
            <div
              className={cn(
                "mt-4 flex items-center justify-center gap-2 font-inter text-sm font-black",
                lastSymmetryCorrect ? "text-success" : "text-danger"
              )}
            >
              {lastSymmetryCorrect ? <CheckCircle2 className="size-5" /> : <XCircle className="size-5" />}
              {lastSymmetryCorrect ? "Correct +3" : "Wrong -1"}
            </div>
          )}
        </section>
      </GameShell>
    );
  }

  return (
    <GameShell
      phaseLabel={
        phase === "blinking"
          ? `Remember dot ${currentDotIndex + 1} of ${dotsToRemember}`
          : `Recall ${recallClicks.length} of ${dotsToRemember}`
      }
      lives={lives}
      level={level}
      score={score}
      streak={streak}
    >
      <section className="mx-auto flex w-full max-w-4xl flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-3 shadow-sm">
          <p className="font-heading text-2xl leading-none text-primary sm:text-3xl">
            {phase === "blinking" ? "Remember this dot!" : "Click in the same order"}
          </p>
          <div className="flex gap-2">
            {Array.from({ length: dotsToRemember }).map((_, index) => (
              <span
                key={index}
                className={cn(
                  "flex size-8 items-center justify-center rounded-full border-2 font-heading text-xl leading-none",
                  index < recallClicks.length
                    ? "border-success bg-success text-black"
                    : index === recallClicks.length && phase === "recall"
                      ? "animate-pulse border-arcade text-arcade"
                      : "border-border text-muted-foreground/50"
                )}
              >
                {index + 1}
              </span>
            ))}
          </div>
        </div>
        <DotField
          dots={dots}
          blinkDotId={blinkDotId}
          recallClicks={recallClicks}
          phase={phase}
          onDotClick={onDotClick}
          shake={recallShake}
        />
      </section>
    </GameShell>
  );
}
