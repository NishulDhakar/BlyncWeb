import Link from "next/link";
import {
  Gamepad2,
  ArrowRight,
  ArrowRightLeft,
  LayoutGrid,
  Calculator,
  Move,
  Puzzle,
  Brain,
  Binary,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { GameStat } from "@/features/profile/actions";
import { getGame, playHref } from "@/games/registry";

const GAME_ICONS: Record<string, LucideIcon> = {
  "switch-challenge": ArrowRightLeft,
  "grid-challenge": LayoutGrid,
  "digit-challenge": Calculator,
  "motion-challenge": Move,
  "deductive-challenge": Puzzle,
  "inductive-challenge": Brain,
  "bubble-math": Binary,
};

export interface GamePerformanceTableProps {
  gameStats: GameStat[];
  className?: string;
}

export function GamePerformanceTable({
  gameStats,
  className,
}: GamePerformanceTableProps) {
  const displayStats = gameStats.filter((game) => game.gamesPlayed > 0);

  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-card p-4 sm:p-5",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Gamepad2 className="h-4 w-4 text-primary shrink-0" />
          <h2 className="text-sm font-semibold tracking-tight text-foreground">
            Practice by game
          </h2>
        </div>
        <Link
          href="/dashboard/games"
          className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
        >
          Browse games →
        </Link>
      </div>
      <p className="mt-0.5 text-xs text-muted-foreground">
        Sessions completed and your best score for each game.
      </p>

      {displayStats.length === 0 ? (
        <div className="mt-4 rounded-lg border border-dashed border-border p-6 text-center">
          <p className="text-sm font-medium text-foreground">No games played yet</p>
          <p className="mt-1 text-sm text-muted-foreground">Start a practice session and your results will show here.</p>
          <Link href="/dashboard/games" className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            Browse games <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : <div className="mt-4 divide-y divide-border/40">
        {displayStats.map((game) => {
          const Icon = GAME_ICONS[game.gameId] ?? Gamepad2;
          const gameDef = getGame(game.gameId);
          const companyTag = gameDef?.company
            ? gameDef.company.charAt(0).toUpperCase() + gameDef.company.slice(1)
            : "Multi-Company";

          return (
            <div
              key={game.gameId}
              className="flex items-center justify-between py-2.5 first:pt-1 last:pb-0"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border/50 bg-muted/30 text-foreground">
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-xs font-semibold text-foreground">
                      {game.gameName}
                    </span>
                    <span className="hidden sm:inline-flex rounded border border-border/40 bg-muted/30 px-1.5 py-0.2 text-[9px] font-medium text-muted-foreground">
                      {companyTag}
                    </span>
                  </div>
                  <span className="text-[11px] text-muted-foreground">
                    {game.gamesPlayed > 0
                      ? `${game.gamesPlayed} ${game.gamesPlayed === 1 ? "round" : "rounds"} completed`
                      : "Not played yet"}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <div className="text-right">
                  <span className="block text-[11px] text-muted-foreground">Best score</span>
                  <span className="text-xs font-semibold tabular-nums text-foreground">
                    {game.bestScore > 0 ? game.bestScore : "—"}
                  </span>
                </div>

                <Link
                  href={(() => {
                    const reg = getGame(game.gameId);
                    return reg ? playHref(reg) : `/play/${game.gameId}`;
                  })()}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-md border border-border bg-muted/30 px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>{game.gamesPlayed > 0 ? "Drill" : "Start"}</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>}
    </div>
  );
}
