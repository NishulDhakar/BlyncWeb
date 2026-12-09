import { getLeaderboard, getUserStanding, type LeaderboardEntry } from "@/features/leaderboard/actions";
import LeaderboardClient, { GAME_TABS } from "./client";
import type { Metadata } from "next";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Leaderboard — Top Capgemini Aptitude Scores | Blync",
  description:
    "See who's leading the Blync cognitive games leaderboard. Top scores across the Switch, Grid, Digit, Deductive, Motion and Inductive challenges on Blync.",
  alternates: {
    canonical: `${siteConfig.url}/leaderboard`,
  },
  openGraph: {
    title: "Leaderboard | Blync Cognitive Games",
    description:
      "Top scores in Capgemini and Cognizant style game-based aptitude practice on Blync.",
    url: `${siteConfig.url}/leaderboard`,
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "Blync Leaderboard" }],
  },
};

export default async function LeaderboardPage(
  props: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
  }
) {
  const searchParams = await props.searchParams;
  const requested = typeof searchParams.game === 'string' ? searchParams.game : 'overall';
  const game = GAME_TABS.some((t) => t.value === requested) ? requested : 'overall';

  // Get current user — fail gracefully so a session/DB error doesn't crash the page
  let currentUserId: string | undefined;
  let currentUser: { name: string | null; image: string | null } | undefined;
  try {
    const session = await auth.api.getSession({
      headers: await headers()
    });
    currentUserId = session?.user?.id;
    currentUser = session?.user ? { name: session.user.name ?? null, image: session.user.image ?? null } : undefined;
  } catch (e) {
    console.error('Failed to fetch session on leaderboard page:', e);
  }

  // Fetch leaderboard data
  try {
    const data = await getLeaderboard(game === 'overall' ? undefined : game);

    // Show the signed-in user's own rank when they are below the visible list
    let outsideEntry: LeaderboardEntry | null = null;
    if (currentUserId && !data.some((e) => e.userId === currentUserId)) {
      const standing = await getUserStanding(currentUserId, game);
      if (standing) {
        outsideEntry = {
          rank: standing.rank,
          userId: currentUserId,
          name: currentUser?.name ?? null,
          image: currentUser?.image ?? null,
          score: standing.score,
          gamesPlayed: standing.gamesPlayed,
        };
      }
    }

    return <LeaderboardClient data={data} gameId={game} currentUserId={currentUserId} outsideEntry={outsideEntry} />;
  } catch (error) {
    console.error('Failed to fetch leaderboard data:', error);
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <h1 className="mb-3 text-3xl font-semibold tracking-tight text-foreground">Leaderboard</h1>
        <p className="text-muted-foreground">The leaderboard could not be loaded right now. Please try again in a minute.</p>
      </div>
    );
  }
}
