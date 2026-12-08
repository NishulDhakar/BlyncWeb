'use client';

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Play, Search, X } from "lucide-react";
import { activeCategories, liveGames, seoHref } from "@/games/registry";
import { isFreeTrialGame } from "@/games/freeTrial";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const games = liveGames();
const categories = activeCategories();

export default function GamesHubClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return games.filter((game) =>
      (category === "all" || game.category === category) &&
      [game.name, game.tagline, game.company, ...game.skills].join(" ").toLowerCase().includes(term)
    );
  }, [query, category]);

  function reset() {
    setQuery("");
    setCategory("all");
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

      <section aria-labelledby="start-heading" className="mb-12 flex flex-col gap-5 rounded-2xl bg-primary p-6 text-primary-foreground sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <h2 id="start-heading" className="font-heading text-xl font-bold">New here? Start with the Switch Challenge.</h2>
          <p className="mt-1 text-sm leading-6 text-primary-foreground/80">It is free, takes three minutes and shows you how timed rounds feel.</p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button asChild variant="secondary" className="min-h-11 rounded-xl px-5 font-semibold"><Link href="/play/switch-challenge"><Play aria-hidden="true" />Play free</Link></Button>
          <Button asChild variant="ghost" className="min-h-11 rounded-xl px-4 font-semibold text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"><Link href="/rules/switch-challenge">Read the rules</Link></Button>
        </div>
      </section>

      <section aria-labelledby="library-heading">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <h2 id="library-heading" className="font-heading text-2xl font-bold tracking-tight">All games</h2>
          <div className="relative w-full sm:w-80">
            <label htmlFor="game-search" className="sr-only">Search by game, company or skill</label>
            <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-3.5 size-4 text-muted-foreground" />
            <Input id="game-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search games, companies or skills" className="h-11 bg-card pl-10" />
          </div>
        </div>
        <div aria-label="Filter games by category" className="mb-4 flex flex-wrap gap-2">
          {["all", ...categories].map((item) => (
            <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={cn("min-h-11 rounded-full border px-4 text-sm font-medium capitalize transition-colors", category === item ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:bg-accent hover:text-foreground")}>
              {item === "all" ? "All games" : item} <span className="ml-1 tabular-nums">{item === "all" ? games.length : games.filter((game) => game.category === item).length}</span>
            </button>
          ))}
        </div>
        <p role="status" className="mb-5 text-sm text-muted-foreground">{filtered.length} {filtered.length === 1 ? "challenge" : "challenges"}{category !== "all" ? ` in ${category}` : " available"}</p>
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border px-6 py-14 text-center">
            <Search aria-hidden="true" className="mx-auto mb-4 size-7 text-muted-foreground" />
            <h3 className="text-lg font-semibold">No matching challenges</h3>
            <p className="mt-2 text-sm text-muted-foreground">Try a game name, company or skill such as memory.</p>
            <Button variant="outline" onClick={reset} className="mt-5 min-h-11"><X aria-hidden="true" />Clear search and filters</Button>
          </div>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((game) => (
              <li key={game.slug}>
                <Link href={seoHref(game)} className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <p className="text-xs font-medium capitalize text-muted-foreground">{game.company === "general" ? "Brain training" : game.company} · {game.category}</p>
                    {isFreeTrialGame(game.slug) || !game.pro
                      ? <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-primary-foreground">Free to try</span>
                      : <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-muted-foreground">Pro</span>}
                  </div>
                  <h3 className="font-heading text-xl font-bold tracking-tight">{game.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{game.tagline}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5"><Clock aria-hidden="true" className="size-3.5" />{game.duration}</span>
                    <span className="capitalize">{game.difficulty}</span>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-2 border-t border-border pt-4 text-sm font-semibold group-hover:text-primary">Open guide <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" /></span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
