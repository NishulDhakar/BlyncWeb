import { count, eq, max } from "drizzle-orm";
import { db } from "@/lib/db";
import { gameScores } from "@/lib/schema";
import { getStreak } from "@/features/streak/actions";
import { getGame } from "@/games/registry";

export interface AchievementGroup {
  id: "rounds" | "streak" | "variety" | "score";
  title: string;
  /** Where the player stands, in words. */
  summary: string;
  /** The number every badge in the group is measured against. */
  value: number;
  badges: { name: string; goal: string; target: number }[];
}

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** Badges worked out from saved scores and the streak, so there is nothing extra to store. */
export async function getAchievements(userId: string): Promise<AchievementGroup[]> {
  const [perGame, streak] = await Promise.all([
    db
      .select({ gameId: gameScores.gameId, rounds: count(), best: max(gameScores.score) })
      .from(gameScores)
      .where(eq(gameScores.userId, userId))
      .groupBy(gameScores.gameId),
    getStreak(userId).catch(() => ({ currentStreak: 0, longestStreak: 0 })),
  ]);

  const rounds = perGame.reduce((sum, row) => sum + Number(row.rounds), 0);
  const games = perGame.filter((row) => getGame(row.gameId)).length;
  const switchBest = perGame.find((row) => row.gameId === "switch-challenge")?.best ?? 0;

  return [
    {
      id: "rounds",
      title: "Rounds finished",
      summary: plural(rounds, "round"),
      value: rounds,
      badges: [
        { name: "First round", goal: "Finish one round", target: 1 },
        { name: "Warmed up", goal: "Finish 10 rounds", target: 10 },
        { name: "Regular", goal: "Finish 50 rounds", target: 50 },
      ],
    },
    {
      id: "streak",
      title: "Daily streak",
      summary: `Longest: ${plural(streak.longestStreak, "day")}`,
      value: streak.longestStreak,
      badges: [
        { name: "Three in a row", goal: "Visit 3 days in a row", target: 3 },
        { name: "Full week", goal: "Visit 7 days in a row", target: 7 },
        { name: "Full month", goal: "Visit 30 days in a row", target: 30 },
      ],
    },
    {
      id: "variety",
      title: "Games tried",
      summary: plural(games, "game"),
      value: games,
      badges: [
        { name: "Curious", goal: "Play 3 different games", target: 3 },
        { name: "All-rounder", goal: "Play 6 different games", target: 6 },
        { name: "Seen it all", goal: "Play 12 different games", target: 12 },
      ],
    },
    {
      id: "score",
      title: "Switch Challenge score",
      summary: `Best: ${switchBest}`,
      value: switchBest,
      badges: [
        { name: "Switched on", goal: "Get 5 right in one round", target: 5 },
        { name: "Quick switch", goal: "Get 12 right in one round", target: 12 },
        { name: "Switch master", goal: "Get 20 right in one round", target: 20 },
      ],
    },
  ];
}
