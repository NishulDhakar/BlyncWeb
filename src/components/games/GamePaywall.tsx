"use client";

import Link from "next/link";
import { ArrowLeft, Check, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import GameArt from "@/games/art/GameArt";
import { FREE_TRIAL_GAME_SLUGS } from "@/games/freeTrial";
import { getGame, liveGames } from "@/games/registry";
import { cn } from "@/lib/utils";

const FREE_GAME = getGame(FREE_TRIAL_GAME_SLUGS[0] ?? "");

interface GamePaywallProps {
  /** The game the player tried to open. Fills in its name and picture. */
  gameSlug?: string;
  /** For Pro features that are not in the game registry. */
  gameName?: string;
  className?: string;
}

export default function GamePaywall({ gameSlug, gameName, className }: GamePaywallProps) {
  const game = gameSlug ? getGame(gameSlug) : undefined;
  const name = gameName ?? game?.name;
  const included = [
    `All ${liveGames().length} games, as many rounds as you like`,
    "Timed rounds modelled on Capgemini, Cognizant and Accenture",
    "Personal bests, score history and a leaderboard place",
  ];

  return (
    <div className={cn("mx-auto max-w-4xl py-6 sm:py-12", className)}>
      <section aria-labelledby="paywall-heading" className="grid overflow-hidden rounded-3xl border border-border bg-card md:grid-cols-2">
        <div className="flex flex-col justify-center border-b border-border bg-muted/50 p-6 sm:p-8 md:border-b-0 md:border-r">
          <div className="overflow-hidden rounded-2xl border border-border"><GameArt slug={game?.slug ?? "grid-challenge"} /></div>
          {game && <p className="mt-5 text-sm leading-6 text-muted-foreground">{game.tagline}</p>}
          {game && <p className="mt-1 text-sm capitalize text-muted-foreground">{game.duration}, {game.difficulty}</p>}
        </div>
        <div className="p-6 sm:p-8">
          <h1 id="paywall-heading" className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">{name ? `${name} is part of Pro` : "This game is part of Pro"}</h1>
          <ul className="mt-5 space-y-3">
            {included.map((line) => (
              <li key={line} className="flex gap-3 text-sm leading-6"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" strokeWidth={3} />{line}</li>
            ))}
          </ul>
          <p className="mt-6 flex items-baseline gap-1.5"><span className="font-heading text-4xl font-bold">₹49</span><span className="text-sm text-muted-foreground">a month, or ₹199 for 6 months</span></p>
          <Button asChild size="lg" className="mt-5 h-12 w-full rounded-xl text-base font-semibold"><Link href="/pricing">Get Blync Pro</Link></Button>
          <p className="mt-2 text-center text-xs text-muted-foreground">Secure payment through Razorpay</p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 border-t border-border pt-4 text-sm font-semibold">
            {FREE_GAME && <Link href={`/play/${FREE_GAME.slug}`} className="inline-flex min-h-11 items-center gap-2 text-primary hover:underline underline-offset-4"><Play aria-hidden="true" className="size-3.5 fill-current" />Play {FREE_GAME.name} free</Link>}
            <Link href="/dashboard/games" className="inline-flex min-h-11 items-center gap-2 text-muted-foreground hover:text-foreground"><ArrowLeft aria-hidden="true" className="size-4" />All games</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
