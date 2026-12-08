import { sql } from "drizzle-orm";
import { unstable_cache } from "next/cache";
import { db } from "@/lib/db";
import { gameScores, users } from "@/lib/schema";

/** Rounded-down live counts, cached for an hour. Falls back to the last known values. */
export const getPlatformStats = unstable_cache(
  async () => {
    try {
      const [userCountResult, scoreCountResult] = await Promise.all([
        db.select({ count: sql<number>`count(*)::int` }).from(users),
        db.select({ count: sql<number>`count(*)::int` }).from(gameScores),
      ]);
      const totalUsers = userCountResult[0]?.count ?? 6443;
      const totalScores = scoreCountResult[0]?.count ?? 11965;
      return {
        users: `${(Math.floor(totalUsers / 100) * 100).toLocaleString("en-IN")}+`,
        rounds: `${(Math.floor(totalScores / 100) * 100).toLocaleString("en-IN")}+`,
      };
    } catch {
      return { users: "6,400+", rounds: "11,900+" };
    }
  },
  ["platform-landing-stats"],
  { revalidate: 3600 }
);
