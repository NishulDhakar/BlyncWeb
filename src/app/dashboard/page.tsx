import { redirect } from "next/navigation";
import { getCachedSession } from "@/lib/auth";
import { getProfileStats, type ProfileStats } from "@/features/profile/actions";
import { getStreak } from "@/features/streak/actions";
import {
  computePerformanceOverview,
  buildContinuePractice,
  buildCompanyPreparation,
  buildRecentActivity,
} from "./dashboard-utils";
import DashboardClient from "./DashboardClient";

export default async function DashboardPage() {
  const session = await getCachedSession();
  if (!session) redirect("/register?redirect=/dashboard");

  const [stats, streak] = await Promise.all([
    getProfileStats(session.user.id).catch((err): ProfileStats => {
      // A busy or slow database must not take the whole dashboard down.
      console.error("[dashboard] stats failed:", err);
      return {
        totalGamesPlayed: 0,
        totalScore: 0,
        rank: null,
        gameStats: [],
        memberSince: new Date(),
        scoreHistory: {},
      };
    }),
    getStreak(session.user.id).catch(() => ({ currentStreak: 0, longestStreak: 0 })),
  ]);

  const overview = computePerformanceOverview(
    stats.totalGamesPlayed,
    stats.gameStats,
    stats.scoreHistory
  );
  const continuePractice = buildContinuePractice(stats.gameStats, stats.scoreHistory);
  const companies = buildCompanyPreparation(stats.gameStats);
  const recentActivity = buildRecentActivity(stats.scoreHistory);

  return (
    <DashboardClient
      firstName={session.user.name?.split(" ")[0] ?? "there"}
      streak={streak}
      overview={overview}
      continuePractice={continuePractice}
      companies={companies}
      recentActivity={recentActivity}
    />
  );
}
