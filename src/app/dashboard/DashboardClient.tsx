"use client";

import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Flame,
  ArrowRightLeft,
  LayoutGrid,
  Calculator,
  Move,
  Puzzle,
  Gamepad2,
  BookOpen,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { CompanyCard } from "@/components/dashboard/CompanyCard";
import { ActivityList } from "@/components/dashboard/ActivityList";
import { useUser } from "@/context/UserContext";
import type {
  PerformanceOverview,
  ContinuePracticeItem,
  CompanyPrepItem,
  RecentActivityItem,
} from "./dashboard-utils";
import type { StreakData } from "@/features/streak/actions";

const GAME_ICON_MAP: Record<string, LucideIcon> = {
  "switch-challenge": ArrowRightLeft,
  "grid-challenge": LayoutGrid,
  "digit-challenge": Calculator,
  "motion-challenge": Move,
  "deductive-challenge": Puzzle,
};

const GAME_DESCRIPTIONS: Record<string, string> = {
  "switch-challenge": "Trace the pattern and find the operator that rearranges each sequence.",
  "grid-challenge": "Remember positions while switching between visual tasks.",
  "digit-challenge": "Use each digit once to build the target number.",
  "motion-challenge": "Plan your moves and clear a path to the exit.",
};

interface Props {
  firstName: string;
  streak: StreakData;
  overview: PerformanceOverview;
  continuePractice: ContinuePracticeItem[];
  companies: CompanyPrepItem[];
  recentActivity: RecentActivityItem[];
}

export default function DashboardClient({
  firstName,
  streak,
  overview,
  continuePractice,
  companies,
  recentActivity,
}: Props) {
  const currentStreakDays = streak.currentStreak;
  const user = useUser();
  const isPro = user?.isPro ?? false;
  const sessionsPlayed = overview.gamesPracticed.value;

  return (
    <div className="space-y-8 sm:space-y-10">
      <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <p className="mb-2 text-sm font-medium text-muted-foreground">Your learning dashboard</p>
          <h1 className="break-words text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {sessionsPlayed === 0 ? `Welcome, ${firstName}.` : `Welcome back, ${firstName}.`}
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
            {sessionsPlayed === 0
              ? "Start small. Pick a skill and get familiar with your next assessment."
              : "A little practice today brings your next assessment closer."}
          </p>
        </div>
        <Link href="/dashboard/games" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          Explore games <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </header>

      <section aria-label="Your practice at a glance" className="grid grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-card">
        {[
          { label: "Sessions completed", value: sessionsPlayed.toLocaleString(), detail: sessionsPlayed === 0 ? "Your first round starts here" : "Every round builds familiarity", icon: Gamepad2 },
          { label: "Est. practice time", value: overview.practiceTime.value, detail: "Based on completed rounds", icon: Clock },
          { label: "Current streak", value: `${currentStreakDays} ${currentStreakDays === 1 ? "day" : "days"}`, detail: `Personal best: ${streak.longestStreak} ${streak.longestStreak === 1 ? "day" : "days"}`, icon: Flame },
        ].map(({ label, value, detail, icon: Icon }) => (
          <div key={label} className="flex items-start gap-4 p-4 sm:p-6">
            <Icon aria-hidden="true" className="mt-1 hidden size-5 shrink-0 text-muted-foreground md:block" />
            <div className="min-w-0">
              <p className="min-h-10 text-xs leading-5 text-muted-foreground sm:min-h-0 sm:text-sm">{label}</p>
              <p className="mt-2 break-words text-2xl font-semibold tracking-tight tabular-nums text-foreground sm:text-3xl">{value}</p>
              <p className="mt-2 hidden text-xs leading-5 text-muted-foreground sm:block">{detail}</p>
            </div>
          </div>
        ))}
      </section>

      <div className="grid items-start gap-8 xl:grid-cols-[minmax(0,1fr)_320px]">
        <section aria-labelledby="practice-heading">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 id="practice-heading" className="text-lg font-semibold tracking-tight">{sessionsPlayed === 0 ? "Find your first challenge" : "Keep your practice going"}</h2>
              <p className="mt-1 text-sm text-muted-foreground">Four core skills. One focused session at a time.</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground">
              {isPro ? <Clock aria-hidden="true" className="size-3.5" /> : <BookOpen aria-hidden="true" className="size-3.5" />}
              {isPro ? "Timed practice" : "Guides included"}
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {continuePractice.map((game) => {
              const Icon = GAME_ICON_MAP[game.slug] ?? Gamepad2;
              const description = GAME_DESCRIPTIONS[game.slug] ?? "Build your reasoning skills with a focused challenge.";
              return (
                <Link key={game.slug} href={isPro ? game.href : `/games/cognitive/${game.slug}`} className="group flex flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40 hover:bg-accent/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-primary/8 text-primary"><Icon aria-hidden="true" className="size-5" /></span>
                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground"><Clock aria-hidden="true" className="size-3.5" />{game.duration}</span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold tracking-tight">{game.name}</h3>
                  <p className="mt-1.5 flex-1 text-sm leading-6 text-muted-foreground">{description}</p>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-border/70 pt-4">
                    <span className="text-xs text-muted-foreground">{game.attempts > 0 ? `${game.attempts} ${game.attempts === 1 ? "round" : "rounds"} played` : "New to you"}</span>
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-primary">
                      {isPro ? (game.attempts > 0 ? "Continue" : "Start practice") : "Read guide"}
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <aside className="space-y-4" aria-label="Practice history and progress">
          <ActivityList activities={recentActivity} />
        </aside>
      </div>

      <section aria-labelledby="companies-heading">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="companies-heading" className="text-lg font-semibold tracking-tight">Prepare for your next company</h2>
            <p className="mt-1 text-sm text-muted-foreground">Get to know the games in each assessment.</p>
          </div>
          <Link href="/dashboard/companies" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg">All companies <ArrowRight aria-hidden="true" className="size-4" /></Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {companies.filter((item) => item.company.registrySlug).slice(0, 3).map((item) => (
            <CompanyCard key={item.company.slug} company={item.company} totalGames={item.totalGames} completedGames={item.completedGames} />
          ))}
        </div>
      </section>
    </div>
  );
}
