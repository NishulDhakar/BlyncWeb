'use client';

import { useMemo, useState } from "react";
import Link from "next/link";
import { Play, Search, X } from "lucide-react";
import { COMPANY_GROUPS, companyNamesFor, groupByCompany, isInCompanySet } from "@/games/companies";
import { liveGames } from "@/games/registry";
import type { CompanySlug } from "@/games/types";
import GameArt from "@/games/art/GameArt";
import CompanyGameSections from "./CompanyGameSections";
import GameCard from "./GameCard";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const games = liveGames();
const companyTabs: { id: "all" | CompanySlug; label: string; count: number }[] = [
  { id: "all", label: "All companies", count: games.length },
  ...COMPANY_GROUPS.map(({ slug, label }) => ({ id: slug, label, count: games.filter((game) => isInCompanySet(game, slug)).length })),
];

export default function GamesHubClient() {
  const [query, setQuery] = useState("");
  const [company, setCompany] = useState<"all" | CompanySlug>("all");
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return games.filter((game) =>
      (company === "all" || isInCompanySet(game, company)) &&
      [game.name, game.tagline, game.category, ...companyNamesFor(game), ...game.skills].join(" ").toLowerCase().includes(term)
    );
  }, [query, company]);
  const selected = COMPANY_GROUPS.find(({ slug }) => slug === company);

  function reset() {
    setQuery("");
    setCompany("all");
  }

  return (
    <div className="mx-auto mt-14 max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <span aria-hidden="true" className="mx-2">/</span>
        <span aria-current="page" className="text-foreground">Games</span>
      </nav>
      <header className="mb-8 max-w-2xl">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">Practice library</p>
        <h1 className="text-balance font-heading text-3xl font-bold tracking-tight sm:text-5xl">Game-based aptitude practice</h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground">
          Games from Capgemini, Cognizant and Accenture assessments. Every guide is free. Switch Challenge is free to play, the rest come with <Link href="/pricing" className="font-medium text-foreground underline underline-offset-4">Blync Pro</Link>.
        </p>
      </header>

      <section aria-labelledby="start-heading" className="mb-12 grid overflow-hidden rounded-2xl bg-primary text-primary-foreground md:grid-cols-[1.5fr_1fr]">
        <div className="p-6 sm:p-8">
          <h2 id="start-heading" className="font-heading text-xl font-bold">New here? Start with the Switch Challenge.</h2>
          <p className="mt-1 text-sm leading-6 text-primary-foreground/80">It is free, takes three minutes and shows you how timed rounds feel.</p>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          <Button asChild variant="secondary" className="min-h-11 rounded-xl px-5 font-semibold"><Link href="/play/switch-challenge"><Play aria-hidden="true" />Play free</Link></Button>
          <Button asChild variant="ghost" className="min-h-11 rounded-xl px-4 font-semibold text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"><Link href="/rules/switch-challenge">Read the rules</Link></Button>
        </div>
        </div>
        <GameArt slug="switch-challenge" className="hidden h-full md:block" />
      </section>

      <section aria-labelledby="library-heading">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <h2 id="library-heading" className="font-heading text-2xl font-bold tracking-tight">Games by company</h2>
          <div className="relative w-full sm:w-80">
            <label htmlFor="game-search" className="sr-only">Search by game, company or skill</label>
            <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-3.5 size-4 text-muted-foreground" />
            <Input id="game-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search games, companies or skills" className="h-11 bg-card pl-10" />
          </div>
        </div>
        <div role="group" aria-label="Filter games by company" className="mb-4 flex flex-wrap gap-2">
          {companyTabs.map(({ id, label, count }) => (
            <button key={id} type="button" aria-pressed={company === id} onClick={() => setCompany(id)} className={cn("min-h-11 rounded-full border px-4 text-sm font-medium transition-colors", company === id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:bg-accent hover:text-foreground")}>
              {label} <span className="ml-1 tabular-nums">{count}</span>
            </button>
          ))}
        </div>
        <p role="status" className="mb-8 text-sm text-muted-foreground">
          {filtered.length} {filtered.length === 1 ? "game" : "games"}{selected ? ` in ${selected.label}` : ""}
          {selected?.href && <>{" · "}<Link href={selected.href} className="font-medium text-foreground underline underline-offset-4">About the {selected.label} round</Link></>}
        </p>
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border px-6 py-14 text-center">
            <Search aria-hidden="true" className="mx-auto mb-4 size-7 text-muted-foreground" />
            <h3 className="text-lg font-semibold">No matching challenges</h3>
            <p className="mt-2 text-sm text-muted-foreground">Try a game name, company or skill such as memory.</p>
            <Button variant="outline" onClick={reset} className="mt-5 min-h-11"><X aria-hidden="true" />Clear search and filters</Button>
          </div>
        ) : company === "all" ? (
          <CompanyGameSections groups={groupByCompany(filtered)} />
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((game) => <li key={game.slug}><GameCard game={game} showCompany={false} /></li>)}
          </ul>
        )}
      </section>
    </div>
  );
}
