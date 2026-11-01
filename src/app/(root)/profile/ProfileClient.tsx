"use client";

import { useCallback } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { signOut } from "@/features/auth/actions";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { CandidateKpis } from "@/components/profile/CandidateKpis";
import { ScoreHistoryChart } from "@/components/profile/ScoreHistoryChart";
import { GamePerformanceTable } from "@/components/profile/GamePerformanceTable";
import { AccountPlanCard } from "@/components/profile/AccountPlanCard";
import type { ProfileStats } from "@/features/profile/actions";
import type { StreakData } from "@/features/streak/actions";
import type { User } from "@/types/user";

interface Subscription {
  planType: string;
  expiresAt: Date | null;
}

interface Props {
  user: User & { isPro?: boolean };
  stats: ProfileStats;
  streak: StreakData;
  subscription: Subscription | null;
}

const AVAILABLE_GAMES = [
  { slug: "switch-challenge", name: "Switch Challenge" },
  { slug: "grid-challenge", name: "Grid Challenge" },
  { slug: "digit-challenge", name: "Digit Challenge" },
  { slug: "motion-challenge", name: "Motion Challenge" },
];

export default function ProfileClient({
  user,
  stats,
  streak,
  subscription,
}: Props) {
  const handleSignOut = useCallback(async () => {
    await signOut();
    window.location.href = "/";
  }, []);

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 pb-12 pt-24 sm:px-6">
      <header className="border-b border-border pb-5">
        <Link
          href="/dashboard"
          className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Dashboard
        </Link>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">Profile &amp; progress</h1>
        <p className="mt-1 text-sm text-muted-foreground">Your account details and practice history.</p>
      </header>

      <ProfileHeader
        user={user}
        memberSince={stats.memberSince}
        onSignOut={handleSignOut}
      />

      <CandidateKpis
        rank={stats.rank}
        totalScore={stats.totalScore}
        gamesPlayed={stats.totalGamesPlayed}
        streakDays={streak.currentStreak}
      />

      <ScoreHistoryChart
        scoreHistory={stats.scoreHistory}
        availableGames={AVAILABLE_GAMES}
      />

      {stats.gameStats.some((game) => game.gamesPlayed > 0) && (
        <GamePerformanceTable gameStats={stats.gameStats} />
      )}

      <AccountPlanCard
        isPro={Boolean(user.isPro)}
        planType={subscription?.planType}
        expiresAt={subscription?.expiresAt}
      />
    </main>
  );
}
