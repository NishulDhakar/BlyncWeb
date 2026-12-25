"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { BookOpen, Clock, Crown, Gamepad2, Lock, Play, Search, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUser } from "@/context/UserContext";
import { isFreeTrialGame } from "@/games/freeTrial";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/base/badges/chip";
import { PillTab, PillTabList } from "@/components/base/tabs/pill-tab";
import GameArt from "@/games/art/GameArt";
import { COMPANY_GROUPS, companyNamesFor, groupByCompany, isInCompanySet } from "@/games/companies";
import type { CompanySlug, GameDefinition } from "@/games/types";

interface GameWithHref extends GameDefinition {
  href: string;
}

interface Props {
  games: GameWithHref[];
  initialSearch?: string;
}

const CATEGORIES: { id: string; label: string }[] = [
  { id: "all", label: "All types" },
  { id: "cognitive", label: "Cognitive" },
  { id: "memory", label: "Memory" },
  { id: "quiz", label: "Quizzes" },
  { id: "communication", label: "Communication" },
  { id: "brain", label: "Brain & strategy" },
];

const COMPANIES: { id: "all" | CompanySlug; label: string }[] = [
  { id: "all", label: "All companies" },
  ...COMPANY_GROUPS.map(({ slug, label }) => ({ id: slug, label })),
];

const DIFFICULTIES = ["all", "easy", "medium", "hard"] as const;

const DIFFICULTY_DOT: Record<string, string> = {
  easy: "bg-lime-500",
  medium: "bg-yellow-500",
  hard: "bg-rose-500",
};

const selectClass =
  "h-10 w-full min-w-0 cursor-pointer rounded-2lg border border-border-button-default bg-background-primary-default px-3 text-body-medium text-text-primary shadow-xs transition-colors hover:border-border-button-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring sm:w-auto";

function companyLabel(company: CompanySlug) {
  return COMPANY_GROUPS.find(({ slug }) => slug === company)?.label ?? company;
}

export default function GamesDirectoryClient({ games, initialSearch = "" }: Props) {
  const user = useUser();
  const isPro = user?.isPro ?? false;
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedCompany, setSelectedCompany] = useState<"all" | CompanySlug>("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");

  const freeGame = useMemo(() => games.find((g) => isFreeTrialGame(g.slug)), [games]);

  const companyCounts = useMemo(
    () => new Map(COMPANIES.map(({ id }) => [id, id === "all" ? games.length : games.filter((g) => isInCompanySet(g, id)).length])),
    [games],
  );

  const filteredGames = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = games.filter((game) => {
      if (q) {
        const haystack = [game.name, game.tagline, game.category, ...companyNamesFor(game), ...game.skills].join(" ").toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (selectedCategory !== "all" && game.category !== selectedCategory) return false;
      if (selectedCompany !== "all" && !isInCompanySet(game, selectedCompany)) return false;
      if (selectedDifficulty !== "all" && game.difficulty !== selectedDifficulty) return false;
      return true;
    });
    // Free users see what they can play right now first.
    if (!isPro) {
      return [...list].sort((a, b) => Number(isFreeTrialGame(b.slug)) - Number(isFreeTrialGame(a.slug)));
    }
    return list;
  }, [games, searchQuery, selectedCategory, selectedCompany, selectedDifficulty, isPro]);

  // One company shows as a single list. Otherwise each company gets its own block.
  const groups = selectedCompany === "all" ? groupByCompany(filteredGames) : [{ slug: selectedCompany, label: companyLabel(selectedCompany), description: "", games: filteredGames }];

  const hasFilters =
    searchQuery !== "" || selectedCategory !== "all" || selectedCompany !== "all" || selectedDifficulty !== "all";

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedCompany("all");
    setSelectedDifficulty("all");
  };

  return (
    <div className="flex flex-col gap-6">
      {/* ── Header ──────────────────────────────────────────────────────── */}
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">Games</h1>
        <p className="text-body-regular text-muted-foreground">
          {games.length} timed practice rounds modelled on Capgemini, Cognizant and Accenture assessments.
        </p>
      </header>

      {/* ── Free plan banner: one upgrade prompt instead of one per card ── */}
      {!isPro && (
        <section
          aria-label="Your plan"
          className="flex flex-col gap-4 rounded-2xl border border-border-button-default bg-background-primary-default p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:p-5"
        >
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-600 dark:bg-accent-950 dark:text-accent-300">
              <Sparkles className="size-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-body-medium font-semibold text-text-primary">You are on the free plan</p>
              <p className="mt-0.5 text-body-regular text-muted-foreground">
                {freeGame ? `${freeGame.name} is free to play. ` : ""}Pro unlocks all {games.length} games.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:flex sm:shrink-0">
            {freeGame && (
              <Button asChild variant="outline" className="h-10">
                <Link href={freeGame.href}>
                  <Play aria-hidden="true" />
                  Play free
                </Link>
              </Button>
            )}
            <Button asChild className={cn("h-10", !freeGame && "col-span-2")}>
              <Link href="/pricing">
                <Crown aria-hidden="true" />
                Get Pro
              </Link>
            </Button>
          </div>
        </section>
      )}

      {/* ── Search & filters ───────────────────────────────────────────── */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <label htmlFor="games-search" className="sr-only">
              Search games
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              id="games-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by game, skill or company"
              className="h-10 w-full rounded-2lg border border-border-button-default bg-background-primary-default pl-9 pr-3 text-body-regular text-text-primary shadow-xs placeholder:text-text-placeholder transition-colors hover:border-border-button-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring"
            />
          </div>
          <div className="grid grid-cols-2 gap-2 sm:flex">
            <label className="sr-only" htmlFor="games-type">
              Type
            </label>
            <select
              id="games-type"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className={selectClass}
            >
              {CATEGORIES.filter((c) => c.id === "all" || games.some((g) => g.category === c.id)).map((c) => (
                <option key={c.id} value={c.id} className="bg-popover text-popover-foreground">
                  {c.label}
                </option>
              ))}
            </select>
            <label className="sr-only" htmlFor="games-difficulty">
              Difficulty
            </label>
            <select
              id="games-difficulty"
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className={selectClass}
            >
              {DIFFICULTIES.map((d) => (
                <option key={d} value={d} className="bg-popover text-popover-foreground">
                  {d === "all" ? "Any difficulty" : d.charAt(0).toUpperCase() + d.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Company pills scroll sideways on small screens instead of wrapping into rows */}
        <div className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
          <PillTabList aria-label="Filter by company" className="min-w-max">
            {COMPANIES.map(({ id, label }) => (
              <PillTab
                key={id}
                isSelected={selectedCompany === id}
                onSelect={() => setSelectedCompany(id)}
                className="px-3 py-1.5"
              >
                {label}
                <span className="ml-1.5 tabular-nums opacity-60">{companyCounts.get(id)}</span>
              </PillTab>
            ))}
          </PillTabList>
        </div>
      </div>

      {/* ── Result count ───────────────────────────────────────────────── */}
      <div className="-mt-2 flex items-center justify-between text-body-regular text-muted-foreground">
        <p role="status">
          {filteredGames.length === games.length
            ? `${games.length} games`
            : `${filteredGames.length} of ${games.length} games`}
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="cursor-pointer text-body-medium text-accent-600 hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* ── Games grid ─────────────────────────────────────────────────── */}
      {filteredGames.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border-button-default px-6 py-16 text-center">
          <Gamepad2 className="mb-3 size-10 text-muted-foreground" aria-hidden="true" />
          <h2 className="text-body-medium font-semibold text-text-primary">No games match</h2>
          <p className="mt-1 max-w-sm text-body-regular text-muted-foreground">
            Try another search term or remove a filter.
          </p>
          <Button variant="outline" onClick={resetFilters} className="mt-4">
            <X aria-hidden="true" />
            Clear all filters
          </Button>
        </div>
      ) : (
        <div className="flex flex-col gap-10">
          {groups.map(({ slug, label, description, games: companyGames }) => (
            <section key={slug} aria-labelledby={`${slug}-games`}>
              <h2 id={`${slug}-games`} className="font-heading text-xl font-bold tracking-tight text-text-primary">{label}</h2>
              {description && <p className="mt-1 text-body-regular text-muted-foreground">{description}</p>}
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3 2xl:grid-cols-4">
                {companyGames.map((game) => (
                  <li key={game.slug}>
                    <GameCard game={game} isPro={isPro} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

function GameCard({ game, isPro }: { game: GameWithHref; isPro: boolean }) {
  const free = isFreeTrialGame(game.slug);
  const playable = isPro || free;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-150 hover:border-primary/60">
      <GameArt slug={game.slug} />
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-heading text-lg font-bold leading-6 tracking-tight">
            {/* A locked game opens its own Pro page, which names the game and its price. */}
            <Link
              href={game.href}
              className="outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-ring"
            >
              {game.name}
            </Link>
          </h3>
          {!isPro &&
            (free ? (
              <Chip color="lime" variant="caption" className="shrink-0">Free</Chip>
            ) : (
              <Chip color="soft" variant="caption" className="shrink-0 gap-1">
                <Lock className="size-3" aria-hidden="true" />
                Pro
              </Chip>
            ))}
        </div>
        <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-6 text-muted-foreground">{game.tagline}</p>

        <div className="mt-3 flex min-h-11 items-center gap-3">
          <p className="flex flex-1 flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1"><Clock className="size-3" aria-hidden="true" />{game.duration}</span>
            <span className="inline-flex items-center gap-1.5 capitalize">
              <span aria-hidden="true" className={cn("size-1.5 rounded-full", DIFFICULTY_DOT[game.difficulty])} />
              {game.difficulty}
            </span>
          </p>
          {game.hasRulesPage && (
            <Link
              href={`/rules/${game.slug}`}
              aria-label={`Rules and guide for ${game.name}`}
              title="Rules and guide"
              className="relative z-10 inline-flex size-11 shrink-0 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <BookOpen className="size-4" aria-hidden="true" />
            </Link>
          )}
          <span aria-hidden="true" className={cn("inline-flex size-11 shrink-0 items-center justify-center rounded-xl transition-colors", playable ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>
            {playable ? <Play className="size-4 fill-current" /> : <Lock className="size-4" />}
          </span>
        </div>
      </div>
    </article>
  );
}
