import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { getGame, seoHref } from "@/games/registry";
import { isFreeTrialGame } from "@/games/freeTrial";
import Container from "../common/Container";
import { SectionHeading } from "./_ui";

const featuredGames = ["switch-challenge", "grid-challenge", "digit-challenge", "motion-challenge"]
  .flatMap((slug) => {
    const game = getGame(slug);
    return game && !game.comingSoon ? [game] : [];
  });

export default function GamesSection() {
  return (
    <section aria-labelledby="featured-games-heading" className="py-16 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            align="left"
            kicker="The four core games"
            title={<span id="featured-games-heading">Pick a game. Learn it. Beat the clock.</span>}
            description="Each guide explains the rules with examples. Switch Challenge is free to play."
            className="max-w-2xl"
          />
          <Link
            href="/games"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline underline-offset-4"
          >
            All games <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredGames.map((game, index) => {
            const free = isFreeTrialGame(game.slug);
            return (
              <li key={game.slug}>
                <Link
                  href={seoHref(game)}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-sm font-bold text-muted-foreground tabular-nums">
                      0{index + 1}
                    </span>
                    {free ? (
                      <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-primary-foreground">
                        Free to try
                      </span>
                    ) : (
                      <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">
                        Pro
                      </span>
                    )}
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-bold tracking-tight">{game.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{game.tagline}</p>
                  <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-sm">
                    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                      <Clock aria-hidden="true" className="size-3.5" />
                      {game.duration}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-foreground group-hover:text-primary">
                      Guide
                      <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
