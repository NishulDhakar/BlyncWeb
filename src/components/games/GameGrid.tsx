import Link from "next/link";
import { gamesInCategory } from "@/games/registry";
import type { GameCategory, GameDefinition } from "@/games/types";
import { groupByCompany } from "@/games/companies";
import CompanyGameSections from "./CompanyGameSections";
import GameCard from "./GameCard";

/**
 * Registry-driven game grid.
 *
 * Replaces GamesCard / MemoryGamesCard / BrainGamesCard, which each held a
 * hand-maintained copy of the game list. A game added to the registry now shows
 * up on its category hub with no further edit — that was the failure mode
 * before: eight games existed in config but only six had cards.
 *
 * Server component: no client JS, and the links are real anchors, so the whole
 * grid is crawlable.
 */

export default function GameGrid({
  category,
  games,
  heading,
}: {
  category?: GameCategory;
  games?: readonly GameDefinition[];
  heading?: string;
}) {
  const items = games ?? (category ? gamesInCategory(category) : []);
  if (items.length === 0) {
    return (
      <section className="mb-12 rounded-2xl border border-dashed border-border bg-card p-6 sm:p-8">
        <h2 className="text-xl font-semibold">No published challenges in this category yet</h2>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">Explore the available games and free guides while this collection is being prepared.</p>
        <Link href="/games" className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground">Browse available games</Link>
      </section>
    );
  }

  // A category can mix companies, so split it. A list passed in is already one company's.
  const groups = games ? [] : groupByCompany(items);
  if (groups.length > 1) {
    return <div className="mb-16"><CompanyGameSections groups={groups} /></div>;
  }

  return (
    <section className="mb-16">
      {heading && <h2 className="mb-6 text-2xl font-semibold">{heading}</h2>}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((game) => (
          <li key={game.slug}><GameCard game={game} showCompany={!games} /></li>
        ))}
      </ul>
    </section>
  );
}
