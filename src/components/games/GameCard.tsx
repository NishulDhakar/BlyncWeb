import Link from "next/link";
import { Clock, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import GameArt from "@/games/art/GameArt";
import { isFreeTrialGame } from "@/games/freeTrial";
import { playHref, seoHref } from "@/games/registry";
import type { GameDefinition } from "@/games/types";

const COMPANY_LABEL: Record<GameDefinition["company"], string | null> = {
  capgemini: "Capgemini",
  cognizant: "Cognizant",
  accenture: "Accenture",
  general: null,
};

/**
 * The one card for a game on every public page: a picture of the game, what
 * you do in it, and how long it takes. The whole card opens the guide, and the
 * play button goes straight to the round. Safe in server and client trees.
 */
export default function GameCard({ game, headingLevel: Heading = "h3", showPlay = true, showCompany = true, className }: {
  game: GameDefinition;
  headingLevel?: "h2" | "h3";
  /** Hide the direct play link where the card only introduces the game. */
  showPlay?: boolean;
  /** Hide the company name where the list is already for one company. */
  showCompany?: boolean;
  className?: string;
}) {
  const free = isFreeTrialGame(game.slug) || !game.pro;
  const company = showCompany && COMPANY_LABEL[game.company];

  return (
    <article className={cn("group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-[border-color,box-shadow] duration-200 hover:border-primary/60 hover:shadow-[0_16px_40px_-24px_rgb(15_40_90/0.45)]", className)}>
      <GameArt slug={game.slug} />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <Heading className="font-heading text-lg font-bold leading-snug tracking-tight">
            <Link href={seoHref(game)} className="after:absolute after:inset-0 group-hover:text-primary">{game.name}</Link>
          </Heading>
          <span className={cn("mt-0.5 shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold", free ? "bg-success/20 text-success-ink dark:text-success" : "bg-secondary text-muted-foreground")}>
            {free ? "Free" : "Pro"}
          </span>
        </div>
        <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{game.tagline}</p>
        <div className="mt-4 flex min-h-11 items-center justify-between gap-3">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            {company && <span>{company}</span>}
            <span className="inline-flex items-center gap-1.5"><Clock aria-hidden="true" className="size-3.5" />{game.duration}</span>
            <span className="capitalize">{game.difficulty}</span>
          </p>
          {showPlay && (
            <Link href={playHref(game)} aria-label={`Play ${game.name}`} className={cn("relative z-10 inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl px-4 text-sm font-semibold transition-colors", free ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-secondary text-foreground hover:bg-accent")}>
              <Play aria-hidden="true" className="size-3.5 fill-current" />
              Play
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
