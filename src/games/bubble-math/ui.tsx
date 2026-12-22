"use client";

import GameSession from "@/games/shell/GameSession";
import { GameResultScreen } from "@/games/shell/GameScreens";

import { ArrowDownNarrowWide, ArrowUpNarrowWide, CheckCircle2, Timer, XCircle } from "lucide-react";

import { cn } from "@/lib/utils";
import type { BubbleOrder, BubblePhase, MathBubble } from "./logic";

type Props = {
  phase: BubblePhase;
  level: number;
  lives: number;
  score: number;
  streak: number;
  bestStreak: number;
  highestLevel: number;
  order: BubbleOrder;
  bubbles: MathBubble[];
  selectedIds: number[];
  expectedIds: number[];
  timeLeft: number;
  timeLimit: number;
  failedReason: string;
  onBubbleClick: (bubbleId: number) => void;
  onReset: () => void;
};

const bubbleColorClass: Record<MathBubble["color"], string> = {
  gold: "border-arcade-ink bg-arcade text-black shadow-[inset_-8px_-10px_0_rgba(138,98,0,0.24),0_0_22px_rgba(255,197,22,0.35)]",
  green: "border-[#15803d] bg-[#4ade80] text-black shadow-[inset_-8px_-10px_0_rgba(20,83,45,0.24),0_0_22px_rgba(34,197,94,0.28)]",
  rose: "border-[#be123c] bg-[#fb8296] text-black shadow-[inset_-8px_-10px_0_rgba(136,19,55,0.22),0_0_22px_rgba(251,113,133,0.28)]",
  blue: "border-[#1d4ed8] bg-[#60a5fa] text-black shadow-[inset_-8px_-10px_0_rgba(29,78,216,0.22),0_0_22px_rgba(96,165,250,0.28)]",
  violet: "border-[#6d28d9] bg-[#a78bfa] text-black shadow-[inset_-8px_-10px_0_rgba(109,40,217,0.22),0_0_22px_rgba(167,139,250,0.28)]",
};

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

function BubbleField({
  phase,
  bubbles,
  selectedIds,
  expectedIds,
  onBubbleClick,
}: Pick<Props, "phase" | "bubbles" | "selectedIds" | "expectedIds" | "onBubbleClick">) {
  const canClick = phase === "playing";

  return (
    <div
      className={cn(
        "relative aspect-[16/10] min-h-[360px] w-full overflow-hidden rounded-2xl border border-border bg-card shadow-sm",
        "",
        phase === "round-failed" && "animate-[grid-shake_0.38s_ease-in-out]"
      )}
    >
      {bubbles.map((bubble) => {
        const selectedIndex = selectedIds.indexOf(bubble.id);
        const isSelected = selectedIndex >= 0;
        // Values stay hidden while the round is live, for screen readers too.
        const revealed = phase === "round-failed" || isSelected;

        return (
          <button
            key={bubble.id}
            type="button"
            disabled={!canClick || isSelected}
            onClick={() => onBubbleClick(bubble.id)}
            className={cn(
              "absolute flex size-[clamp(92px,17vw,140px)] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-4 px-3 text-center transition-all duration-200",
              bubbleColorClass[bubble.color],
              canClick && !isSelected && "hover:-translate-y-[calc(50%+4px)] hover:scale-105 focus-visible:ring-4 focus-visible:ring-ring/50",
              isSelected && "scale-90 opacity-55 grayscale"
            )}
            style={{ left: `${bubble.x}%`, top: `${bubble.y}%` }}
            aria-label={revealed ? `${bubble.expression} equals ${bubble.value}` : bubble.expression}
          >
            <span className="font-heading text-[clamp(1.35rem,3.8vw,2.25rem)] leading-none">
              {bubble.expression}
            </span>
            {revealed && (
              <span className="mt-1.5 text-sm font-semibold leading-none">
                {phase === "round-failed" ? `= ${bubble.value} (${expectedIds.indexOf(bubble.id) + 1})` : `Pick ${selectedIndex + 1}`}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

function TimerBar({ timeLeft, timeLimit }: Pick<Props, "timeLeft" | "timeLimit">) {
  const progress = Math.max(0, timeLeft / timeLimit);

  return (
    <div className="rounded-2xl border border-border bg-card p-3 text-card-foreground shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <Timer className="size-4" />
          Timer
        </p>
        <p className="font-heading text-xl font-bold leading-none tabular-nums text-primary">{timeLeft}s</p>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
        <div
          className={cn(
            "h-full transition-all duration-500",
            progress > 0.5 ? "bg-success" : progress > 0.25 ? "bg-arcade" : "bg-danger"
          )}
          style={{ width: `${progress * 100}%` }}
        />
      </div>
    </div>
  );
}

function OrderBadge({ order }: { order: BubbleOrder }) {
  const Icon = order === "asc" ? ArrowUpNarrowWide : ArrowDownNarrowWide;

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground shadow-sm">
      <div className="hidden size-12 shrink-0 items-center justify-center rounded-xl bg-arcade text-black sm:flex">
        <Icon className="size-7" />
      </div>
      <div>
        <p className="text-xs font-medium text-muted-foreground">
          Requested order
        </p>
        <p className="mt-0.5 font-heading text-lg font-bold leading-tight text-card-foreground sm:text-2xl">
          {order === "asc" ? "Lowest to Highest" : "Highest to Lowest"}
        </p>
      </div>
    </div>
  );
}

export default function BubbleMathUI({
  phase,
  level,
  lives,
  score,
  streak,
  bestStreak,
  highestLevel,
  order,
  bubbles,
  selectedIds,
  expectedIds,
  timeLeft,
  timeLimit,
  failedReason,
  onBubbleClick,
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
        <GameResultScreen score={score} levelsCleared={highestLevel} bestStreak={bestStreak} onRestart={onReset} />
      </GameShell>
    );
  }

  return (
    <GameShell
      phaseLabel={
        phase === "round-success"
          ? "Correct sequence"
          : phase === "round-failed"
            ? failedReason
            : "Pop the bubbles in order"
      }
      lives={lives}
      level={level}
      score={score}
      streak={streak}
    >
      <section className="mx-auto flex w-full max-w-4xl flex-col gap-4">
        <div className="grid grid-cols-[1.3fr_1fr] gap-2 sm:gap-4 lg:grid-cols-[1fr_240px]">
          <OrderBadge order={order} />
          <TimerBar timeLeft={timeLeft} timeLimit={timeLimit} />
        </div>

        {(phase === "round-success" || phase === "round-failed") && (
          <div
            className={cn(
              "flex items-center justify-center gap-2 rounded-xl border-2 bg-card p-3 text-sm font-semibold",
              phase === "round-success"
                ? "border-success-ink text-success"
                : "border-danger-ink text-danger"
            )}
          >
            {phase === "round-success" ? <CheckCircle2 className="size-5" /> : <XCircle className="size-5" />}
            {phase === "round-success" ? "+10. Next round loading." : `${failedReason}. The right order is numbered below.`}
          </div>
        )}

        <BubbleField
          phase={phase}
          bubbles={bubbles}
          selectedIds={selectedIds}
          expectedIds={expectedIds}
          onBubbleClick={onBubbleClick}
        />
      </section>
    </GameShell>
  );
}
