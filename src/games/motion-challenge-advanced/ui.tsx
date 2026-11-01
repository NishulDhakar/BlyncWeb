"use client";

import GameSession from "@/games/shell/GameSession";
import { GameResultScreen } from "@/games/shell/GameScreens";

import { CheckCircle2, RotateCcw, SkipForward, Target, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import MotionChallengeBoard from "./board";
import type { MotionEntity, MotionGameStatus, MotionLevel, MoveDirection } from "./logic";

type Props = {
  levelNumber: number;
  totalLevels: number;
  level: MotionLevel;
  timer: string;
  entities: MotionEntity[];
  selectedId: string | null;
  moves: number;
  score: number;
  correct: number;
  wrong: number;
  gameStatus: MotionGameStatus;
  isLevelWon: boolean;
  onSelect: (id: string | null) => void;
  onMove: (id: string, direction: MoveDirection) => void;
  onResetLevel: () => void;
  onSkipLevel: () => void;
  onNextLevel: () => void;
  onResetGame: () => void;
};

function GameShell({
  children,
  phaseLabel,
  levelNumber,
  totalLevels,
  timer,
  score,
  correct,
  wrong,
}: {
  children: React.ReactNode;
  phaseLabel: string;
  levelNumber: number;
  totalLevels: number;
  timer: string;
  score: number;
  correct: number;
  wrong: number;
}) {
  const progress = Math.min(100, Math.round(((levelNumber - 1) / totalLevels) * 100));

  return <GameSession level={`${levelNumber}/${totalLevels}`} score={score} timer={timer} progress={progress} hud={<><span>{correct} solved</span><span>{wrong} skipped</span></>} instruction={phaseLabel}>{children}</GameSession>;
}

function LevelCard({
  level,
  moves,
  levelNumber,
  totalLevels,
}: {
  level: MotionLevel;
  moves: number;
  levelNumber: number;
  totalLevels: number;
}) {
  const overPar = moves > level.par;

  return (
    <div className="rounded-2xl border border-border bg-card p-3 text-card-foreground shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-inter text-[10px] font-black uppercase tracking-wide text-muted-foreground">
            Board · {levelNumber}/{totalLevels}
          </p>
          <p className="mt-1 font-heading text-2xl leading-none text-card-foreground sm:text-3xl">
            {level.name}
          </p>
        </div>
        <div className="text-right">
          <p className="font-inter text-[10px] font-black uppercase tracking-wide text-muted-foreground">
            Moves / Par
          </p>
          <p
            className={cn(
              "mt-1 font-heading text-3xl leading-none",
              overPar ? "text-danger" : "text-primary"
            )}
          >
            {moves}/{level.par}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function MotionChallengeUI({
  levelNumber,
  totalLevels,
  level,
  timer,
  entities,
  selectedId,
  moves,
  score,
  correct,
  wrong,
  gameStatus,
  isLevelWon,
  onSelect,
  onMove,
  onResetLevel,
  onSkipLevel,
  onNextLevel,
  onResetGame,
}: Props) {
  if (gameStatus === "results") {

    return (
      <GameShell
        phaseLabel="Session complete"
        levelNumber={levelNumber}
        totalLevels={totalLevels}
        timer={timer}
        score={score}
        correct={correct}
        wrong={wrong}
      >
        <GameResultScreen score={score} correct={correct} wrong={wrong} levelsCleared={levelNumber} onRestart={onResetGame} />
      </GameShell>
    );
  }

  return (
    <GameShell
      phaseLabel={isLevelWon ? "Board cleared — move to the next!" : "Move the red ball into the hole"}
      levelNumber={levelNumber}
      totalLevels={totalLevels}
      timer={timer}
      score={score}
      correct={correct}
      wrong={wrong}
    >
      <section className="mx-auto flex w-full max-w-4xl flex-col gap-3 sm:gap-4">
        <div className="grid gap-3 lg:grid-cols-[1fr_250px] lg:gap-4">
          <LevelCard level={level} moves={moves} levelNumber={levelNumber} totalLevels={totalLevels} />
          <div className="rounded-2xl border border-border bg-card p-3 text-card-foreground shadow-sm">
            <p className="text-xs font-medium text-muted-foreground">Board controls</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={onResetLevel}
                className="game-button game-button-secondary"
                aria-label="Reset board"
              >
                <RotateCcw className="size-4" />
                Reset
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={onSkipLevel}
                className="game-button game-button-secondary"
                aria-label="Skip board"
              >
                <SkipForward className="size-4" />
                Skip
              </Button>
            </div>
          </div>
        </div>

        {isLevelWon && (
          <div className="flex flex-col items-center gap-3 rounded-lg border-4 border-success-ink bg-card p-4 shadow-sm sm:flex-row sm:justify-between">
            <div className="flex items-center gap-2 font-inter text-sm font-black text-success">
              <CheckCircle2 className="size-5" />
              Cleared in {moves} moves
            </div>
            {levelNumber < totalLevels && (
              <Button
                variant="outline"
                size="sm"
                onClick={onNextLevel}
                className="game-button game-button-primary"
                aria-label="Next level"
              >
                Next Level
                <SkipForward className="size-4" />
              </Button>
            )}
          </div>
        )}

        <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-4">
          <MotionChallengeBoard
            level={level}
            entities={entities}
            selectedId={selectedId}
            disabled={isLevelWon}
            onSelect={onSelect}
            onMove={onMove}
          />
          <aside className="grid gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm lg:content-start">
            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-md border-2 border-[#7f1d1d] bg-[#ef4444] text-white">
                <Target className="size-5" />
              </div>
              <p className="font-inter text-sm font-semibold leading-6 text-muted-foreground">
                Drag a piece to any eligible cell, or tap it and use the arrow buttons.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-md border-2 border-[#92400e] bg-arcade text-black">
                <Zap className="size-5" />
              </div>
              <p className="font-inter text-sm font-semibold leading-6 text-muted-foreground">
                Horizontal and vertical blocks only slide along their own track.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </GameShell>
  );
}
