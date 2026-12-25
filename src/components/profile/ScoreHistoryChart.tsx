import { useState } from "react";
import Link from "next/link";
import { ChartNoAxesColumnIncreasing, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ScoreEntry } from "@/features/profile/actions";
import { formatGameHistoryChart } from "@/app/(app)/dashboard/profile/profile-utils";

export interface ScoreHistoryChartProps {
  scoreHistory: Record<string, ScoreEntry[]>;
  availableGames: { slug: string; name: string }[];
  className?: string;
}

export function ScoreHistoryChart({
  scoreHistory,
  availableGames,
  className,
}: ScoreHistoryChartProps) {
  const [selectedGame, setSelectedGame] = useState<string>("all");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const sessions = formatGameHistoryChart(scoreHistory, selectedGame);

  const hasSessions = sessions.length > 0;
  const scores = sessions.map((s) => s.score);
  const minScore = hasSessions ? Math.min(...scores) : 0;
  const maxScore = hasSessions ? Math.max(...scores) : 0;

  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-card p-4 sm:p-5",
        className
      )}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <ChartNoAxesColumnIncreasing className="h-4 w-4 text-primary shrink-0" />
            <h2 className="text-sm font-semibold tracking-tight text-foreground">
              Practice history
            </h2>
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Recent scores. Scores can use different scales across games.
          </p>
        </div>

        {/* Game Filter tabs */}
        <div className="flex flex-wrap items-center gap-1 rounded-lg border border-border/40 bg-muted/30 p-0.5 self-start sm:self-auto">
          <button
            type="button"
            aria-pressed={selectedGame === "all"}
            onClick={() => setSelectedGame("all")}
            className={cn(
              "min-h-10 rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              selectedGame === "all"
                ? "bg-card text-foreground font-semibold shadow-2xs"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            All
          </button>
          {availableGames.slice(0, 4).map((game) => (
            <button
              key={game.slug}
              type="button"
              aria-pressed={selectedGame === game.slug}
              onClick={() => setSelectedGame(game.slug)}
              className={cn(
                "min-h-10 rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                selectedGame === game.slug
                  ? "bg-card text-foreground font-semibold shadow-2xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {game.name.replace(" Challenge", "")}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-xs text-muted-foreground" aria-live="polite">
        {hasSessions ? `${sessions.length} recent sessions${selectedGame === "all" ? "" : ` · ${availableGames.find((game) => game.slug === selectedGame)?.name ?? "Selected game"}`}` : "No sessions in this view yet"}
      </p>

      {!hasSessions ? (
        <div className="mt-2 rounded-lg border border-dashed border-border p-6 text-center">
          <p className="text-sm font-medium text-foreground">No practice history yet</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Complete a game session and your scores will appear here.
          </p>
          <Link href="/dashboard/games" className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Browse games <ArrowRight className="h-4 w-4" /></Link>
        </div>
      ) : (
        <div className="mt-5">
          <div className="relative flex h-32 items-end gap-1.5 border-b border-border/50 pb-2 pt-4 sm:gap-2">
            {sessions.map((session, idx) => {
              const heightPercent = maxScore === minScore ? 64 : 20 + ((session.score - minScore) / (maxScore - minScore)) * 76;
              const isHovered = hoveredIndex === idx;

              return (
                <div
                  key={session.sessionNumber}
                  tabIndex={0}
                  aria-label={`Session ${session.sessionNumber}, score ${session.score}, ${session.dateStr}`}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onFocus={() => setHoveredIndex(idx)}
                  onBlur={() => setHoveredIndex(null)}
                  className="group relative flex flex-1 flex-col items-center justify-end h-full cursor-pointer"
                >
                  {/* Tooltip */}
                  {isHovered && (
                    <div className="absolute -top-10 z-20 flex flex-col items-center rounded-md border border-border/70 bg-popover px-2 py-1 shadow-md animate-in fade-in-0 duration-100">
                      <span className="text-[10px] font-bold text-popover-foreground">
                        Score {session.score}
                      </span>
                      <span className="text-[9px] text-muted-foreground whitespace-nowrap">
                        {session.dateStr}
                      </span>
                    </div>
                  )}

                  {/* Bar */}
                  <div
                    className={cn(
                      "w-full rounded-t-sm transition-all duration-150",
                      isHovered
                        ? "bg-primary"
                        : "bg-muted-foreground/25 group-hover:bg-primary/70"
                    )}
                    style={{ height: `${heightPercent}%` }}
                  />
                </div>
              );
            })}
          </div>

          {/* X-axis labels */}
          <div className="mt-1.5 flex justify-between text-[10px] text-muted-foreground">
            <span>Older</span>
            <span>Newer</span>
          </div>
        </div>
      )}
    </div>
  );
}
