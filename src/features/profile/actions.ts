"use server";

import { db } from "@/lib/db";
import { gameScores, users } from "@/lib/schema";
import { count, desc, eq, max, sql } from "drizzle-orm";
import { unstable_cache } from "next/cache";

import { getGame } from "@/games/registry";

const GAME_NAMES: Record<string, string> = {
  "switch-challenge": "Switch Challenge",
  "grid-challenge": "Grid Challenge",
  "digit-challenge": "Digit Challenge",
  "deductive-challenge": "Deductive Challenge",
  "motion-challenge": "Motion Challenge",
  "inductive-challenge": "Inductive Challenge",
  "shape-switch-challenge": "Shape Switch Challenge",
};

export interface GameStat {
  gameId: string;
  gameName: string;
  bestScore: number;
  gamesPlayed: number;
}

export interface ScoreEntry {
  score: number;
  createdAt: Date;
}

export interface ProfileStats {
  totalGamesPlayed: number;
  totalScore: number;
  rank: number | null;
  gameStats: GameStat[];
  memberSince: Date;
  // Score history available to all users — everything is free
  scoreHistory: Record<string, ScoreEntry[]>;
}

// Rank = 1 + number of players whose total of per-game bests beats this user's.
// Done in SQL so we no longer download every score on the platform per profile view.
// Cached for a minute per user; the rest of the profile stays live.
const getOverallRank = unstable_cache(
  async (userId: string): Promise<number> => {
    const rows = (await db.execute(sql`
      WITH bests AS (
        SELECT "userId", "gameId", MAX(score) AS best
        FROM game_score
        GROUP BY "userId", "gameId"
      ),
      totals AS (
        SELECT "userId", SUM(best) AS total FROM bests GROUP BY "userId"
      )
      SELECT 1 + COUNT(*)::int AS rank
      FROM totals
      WHERE total > (SELECT COALESCE(SUM(best), 0) FROM bests WHERE "userId" = ${userId})
    `)) as unknown as { rank: number }[];
    return Number(rows[0]?.rank) || 1;
  },
  ["profile-overall-rank"],
  { revalidate: 60, tags: ["leaderboard"] }
);

export async function getProfileStats(userId: string): Promise<ProfileStats> {
  // All independent queries run in parallel: one round trip instead of four in a row.
  const [perGame, rank, user, history] = await Promise.all([
    db
      .select({
        gameId: gameScores.gameId,
        bestScore: max(gameScores.score),
        gamesPlayed: count(),
      })
      .from(gameScores)
      .where(eq(gameScores.userId, userId))
      .groupBy(gameScores.gameId),
    // The rank query scans the whole score table. If it times out or the pool is
    // busy, show the profile without a rank rather than failing the page.
    getOverallRank(userId).catch((err) => {
      console.error("[profile] rank lookup failed:", err);
      return null;
    }),
    db
      .select({ createdAt: users.createdAt })
      .from(users)
      .where(eq(users.id, userId))
      .limit(1),
    // Score history: last 30 per game
    db
      .select({ gameId: gameScores.gameId, score: gameScores.score, createdAt: gameScores.createdAt })
      .from(gameScores)
      .where(eq(gameScores.userId, userId))
      .orderBy(desc(gameScores.createdAt))
      .limit(30 * Object.keys(GAME_NAMES).length),
  ]);

  const gameStats: GameStat[] = perGame.map((row) => ({
    gameId: row.gameId,
    gameName: getGame(row.gameId)?.name ?? GAME_NAMES[row.gameId] ?? row.gameId,
    bestScore: row.bestScore ?? 0,
    gamesPlayed: Number(row.gamesPlayed),
  }));
  gameStats.sort((a, b) => b.bestScore - a.bestScore);

  const totalGamesPlayed = gameStats.reduce((a, g) => a + g.gamesPlayed, 0);
  const totalScore = gameStats.reduce((a, g) => a + g.bestScore, 0);

  const scoreHistory: Record<string, ScoreEntry[]> = {};
  for (const row of history) {
    if (!scoreHistory[row.gameId]) scoreHistory[row.gameId] = [];
    if (scoreHistory[row.gameId].length < 30) {
      scoreHistory[row.gameId].push({ score: row.score, createdAt: row.createdAt });
    }
  }

  return {
    totalGamesPlayed,
    totalScore,
    rank: totalGamesPlayed > 0 ? rank : null,
    gameStats,
    memberSince: user[0]?.createdAt ?? new Date(),
    scoreHistory,
  };
}
