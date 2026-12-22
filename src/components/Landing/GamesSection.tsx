import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getGame } from "@/games/registry";
import GameCard from "@/components/games/GameCard";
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
          {featuredGames.map((game) => <li key={game.slug}><GameCard game={game} showPlay={false} /></li>)}
        </ul>
      </Container>
    </section>
  );
}
