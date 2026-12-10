"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  ArrowRight,
  Clock,
  BookOpen,
  ArrowRightLeft,
  Calculator,
  LayoutGrid,
  Move,
  Puzzle,
  Binary,
  Route,
  KeyRound,
  HelpCircle,
  Mic,
  Headphones,
  FileText,
  MessageSquare,
  Brain,
  RotateCcw,
  Hash,
  Grid3X3,
  Flag,
  X,
  Activity,
  Layers,
  Target,
  Dices,
  Gamepad2,
  Crown,
  Lock,
  Play,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUser } from "@/context/UserContext";
import { isFreeTrialGame } from "@/games/freeTrial";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/base/badges/chip";
import { PillTab, PillTabList } from "@/components/base/tabs/pill-tab";
import type { GameDefinition } from "@/games/types";

const GAME_ICON_MAP: Record<string, LucideIcon> = {
  "switch-challenge": ArrowRightLeft,
  "digit-challenge": Calculator,
  "grid-challenge": LayoutGrid,
  "motion-challenge": Move,
  "motion-challenge-advanced": Move,
  "deductive-challenge": Puzzle,
  "bubble-math": Binary,
  "grid-puzzle": LayoutGrid,
  "path-finder": Route,
  "key-and-door": KeyRound,
  "accenture-technical-quiz": HelpCircle,
  "read-aloud": Mic,
  "listen-and-repeat": Headphones,
  "grammar-round": BookOpen,
  "comprehension-round": FileText,
  "open-response": MessageSquare,
  "inductive-challenge": Brain,
  "recall-challenge": RotateCcw,
  "sudoku": Hash,
  "15-puzzle": Grid3X3,
  "minesweeper": Flag,
  "tic-tac-toe": X,
  "snake": Activity,
  "memory-match-pairs": Layers,
  "ant-smasher": Target,
  "dice-roller": Dices,
};

interface GameWithHref extends GameDefinition {
  href: string;
}

interface Props {
  games: GameWithHref[];
  initialSearch?: string;
}

const CATEGORIES: { id: string; label: string }[] = [
  { id: "all", label: "All" },
  { id: "cognitive", label: "Cognitive" },
  { id: "memory", label: "Memory" },
  { id: "quiz", label: "Quizzes" },
  { id: "communication", label: "Communication" },
  { id: "brain", label: "Brain & strategy" },
];

const COMPANIES: { id: string; label: string }[] = [
  { id: "all", label: "All companies" },
  { id: "capgemini", label: "Capgemini" },
  { id: "cognizant", label: "Cognizant" },
  { id: "accenture", label: "Accenture" },
  { id: "general", label: "General" },
];

const DIFFICULTIES = ["all", "easy", "medium", "hard"] as const;

const DIFFICULTY_DOT: Record<string, string> = {
  easy: "bg-lime-500",
  medium: "bg-yellow-500",
  hard: "bg-rose-500",
};

const selectClass =
  "h-10 w-full min-w-0 cursor-pointer rounded-2lg border border-border-button-default bg-background-primary-default px-3 text-body-medium text-text-primary shadow-xs transition-colors hover:border-border-button-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring sm:w-auto";

function companyLabel(company: string) {
  return company === "general" ? "General" : company.charAt(0).toUpperCase() + company.slice(1);
}

export default function GamesDirectoryClient({ games, initialSearch = "" }: Props) {
  const user = useUser();
  const isPro = user?.isPro ?? false;
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedCompany, setSelectedCompany] = useState("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");

  const freeGame = useMemo(() => games.find((g) => isFreeTrialGame(g.slug)), [games]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: games.length };
    for (const g of games) counts[g.category] = (counts[g.category] ?? 0) + 1;
    return counts;
  }, [games]);

  const filteredGames = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = games.filter((game) => {
      if (q) {
        const haystack = [game.name, game.tagline, game.company, ...game.skills].join(" ").toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (selectedCategory !== "all" && game.category !== selectedCategory) return false;
      if (selectedCompany !== "all" && game.company !== selectedCompany) return false;
      if (selectedDifficulty !== "all" && game.difficulty !== selectedDifficulty) return false;
      return true;
    });
    // Free users see what they can play right now first.
    if (!isPro) {
      return [...list].sort((a, b) => Number(isFreeTrialGame(b.slug)) - Number(isFreeTrialGame(a.slug)));
    }
    return list;
  }, [games, searchQuery, selectedCategory, selectedCompany, selectedDifficulty, isPro]);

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
        <p className="text-body-regular text-text-secondary">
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
              <p className="mt-0.5 text-body-regular text-text-secondary">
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
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-tertiary"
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
            <label className="sr-only" htmlFor="games-company">
              Company
            </label>
            <select
              id="games-company"
              value={selectedCompany}
              onChange={(e) => setSelectedCompany(e.target.value)}
              className={selectClass}
            >
              {COMPANIES.map((c) => (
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

        {/* Category pills scroll sideways on small screens instead of wrapping into rows */}
        <div className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
          <PillTabList aria-label="Filter by category" className="min-w-max">
            {CATEGORIES.filter((c) => (categoryCounts[c.id] ?? 0) > 0).map((cat) => (
              <PillTab
                key={cat.id}
                isSelected={selectedCategory === cat.id}
                onSelect={() => setSelectedCategory(cat.id)}
                className="px-3 py-1.5"
              >
                {cat.label}
                <span className="ml-1.5 tabular-nums opacity-60">{categoryCounts[cat.id]}</span>
              </PillTab>
            ))}
          </PillTabList>
        </div>
      </div>

      {/* ── Result count ───────────────────────────────────────────────── */}
      <div className="-mt-2 flex items-center justify-between text-body-regular text-text-secondary">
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
          <Gamepad2 className="mb-3 size-10 text-text-tertiary" aria-hidden="true" />
          <h2 className="text-body-medium font-semibold text-text-primary">No games match</h2>
          <p className="mt-1 max-w-sm text-body-regular text-text-secondary">
            Try another search term or remove a filter.
          </p>
          <Button variant="outline" onClick={resetFilters} className="mt-4">
            <X aria-hidden="true" />
            Clear all filters
          </Button>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3 2xl:grid-cols-4">
          {filteredGames.map((game) => (
            <li key={game.slug}>
              <GameCard game={game} isPro={isPro} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function GameCard({ game, isPro }: { game: GameWithHref; isPro: boolean }) {
  const Icon = GAME_ICON_MAP[game.slug] ?? Gamepad2;
  const free = isFreeTrialGame(game.slug);
  const playable = isPro || free;
  const href = playable ? game.href : "/pricing";
  const actionLabel = isPro ? "Play" : free ? "Play free" : "Unlock with Pro";

  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-border-button-default bg-background-primary-default p-4 shadow-xs transition-[border-color,box-shadow] duration-150 hover:border-border-button-hover hover:shadow-sm sm:p-5">
      {/* Top: icon, name, meta */}
      <div className="flex items-start gap-3">
        <div
          className={cn(
            "flex size-11 shrink-0 items-center justify-center rounded-xl transition-colors",
            playable
              ? "bg-accent-50 text-accent-600 dark:bg-accent-950 dark:text-accent-300"
              : "bg-background-secondary-default text-text-secondary"
          )}
        >
          <Icon className="size-5" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h2 className="text-base font-semibold leading-6 tracking-tight text-text-primary">
              <Link
                href={href}
                className="outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-border-focus-ring"
              >
                {game.name}
              </Link>
            </h2>
            {!isPro &&
              (free ? (
                <Chip color="lime" variant="caption" className="shrink-0">
                  Free
                </Chip>
              ) : (
                <Chip color="soft" variant="caption" className="shrink-0 gap-1">
                  <Lock className="size-3" aria-hidden="true" />
                  Pro
                </Chip>
              ))}
          </div>
          <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-caption-1-medium text-text-secondary">
            <span>{companyLabel(game.company)}</span>
            <span aria-hidden="true" className="text-text-tertiary">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3" aria-hidden="true" />
              {game.duration}
            </span>
            <span aria-hidden="true" className="text-text-tertiary">·</span>
            <span className="inline-flex items-center gap-1.5 capitalize">
              <span aria-hidden="true" className={cn("size-1.5 rounded-full", DIFFICULTY_DOT[game.difficulty])} />
              {game.difficulty}
            </span>
          </p>
        </div>
      </div>

      {/* Body */}
      <p className="mt-3 line-clamp-2 flex-1 text-body-regular text-text-secondary">{game.tagline}</p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {game.skills.slice(0, 2).map((skill) => (
          <Chip key={skill} color="soft" variant="caption">
            {skill}
          </Chip>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center gap-2 border-t border-border-button-default pt-4">
        <span
          aria-hidden="true"
          className={cn(
            "inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-2lg text-body-medium transition-colors",
            free && !isPro
              ? "bg-button-primary text-text-white shadow-xs"
              : playable
                ? "bg-button-ghost-background text-button-ghost-foreground group-hover:bg-button-ghost-hover"
                : "border border-border-button-default text-text-primary group-hover:bg-background-primary-hover"
          )}
        >
          {playable ? <Play className="size-3.5" /> : <Lock className="size-3.5" />}
          {actionLabel}
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>

        {game.hasRulesPage && (
          <Link
            href={`/rules/${game.slug}`}
            aria-label={`Rules and guide for ${game.name}`}
            title="Rules and guide"
            className="relative z-10 inline-flex size-9 items-center justify-center rounded-2lg border border-border-button-default text-text-secondary transition-colors hover:bg-background-primary-hover hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring"
          >
            <BookOpen className="size-4" aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  );
}
