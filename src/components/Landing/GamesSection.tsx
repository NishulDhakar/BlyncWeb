import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { getGame, seoHref } from "@/games/registry";
import Container from "../common/Container";

const featuredGames = ["switch-challenge", "grid-challenge", "digit-challenge", "motion-challenge"]
  .flatMap((slug) => {
    const game = getGame(slug);
    return game && !game.comingSoon ? [game] : [];
  });

export default function GamesSection() {
  return (
    <section aria-labelledby="featured-games-heading" className="border-y border-border bg-secondary/30 py-12 sm:py-16">
      <Container>
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Start with a challenge</p>
            <h2 id="featured-games-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">Practise Capgemini cognitive games</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">Learn the rules for free, then try timed practice with Blync Pro.</p>
          </div>
          <Link href="/games" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold">View all games <ArrowRight aria-hidden="true" className="size-4" /></Link>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredGames.map((game) => (
            <li key={game.slug}>
              <Link href={seoHref(game)} className="group flex h-full flex-col rounded-xl border border-border bg-card p-5 transition-colors hover:border-foreground/30">
                <h3 className="text-lg font-semibold">{game.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{game.tagline}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs text-muted-foreground"><Clock aria-hidden="true" className="size-3.5" />{game.duration}</span>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium">Explore challenge <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
