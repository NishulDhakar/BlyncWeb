"use server";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { db } from "@/lib/db";
import { gameScores } from "@/lib/schema";
import { randomUUID } from "crypto";
import { and, count, eq, max } from "drizzle-orm";

/**
 * Save a game score for the authenticated user.
 */
export async function saveScore(gameId: string, score: number) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session) {
      return { success: false, error: "Unauthorized" };
    }

    await db.insert(gameScores).values({
      id: randomUUID(),
      userId: session.user.id,
      gameId,
      score,
    });

    return { success: true };
  } catch (error) {
    console.error("Failed to save score:", error);
    return { success: false, error: "Failed to save score" };
  }
}

export interface PersonalBest {
  /** Highest saved score, or null when the player has never finished a round. */
  best: number | null;
  /** Finished rounds of this game. */
  rounds: number;
}

/** The signed-in player's record for one game. Null for guests or on failure. */
export async function getPersonalBest(gameId: string): Promise<PersonalBest | null> {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) return null;

    const [row] = await db
      .select({ best: max(gameScores.score), rounds: count() })
      .from(gameScores)
      .where(and(eq(gameScores.userId, session.user.id), eq(gameScores.gameId, gameId)));

    return { best: row?.best ?? null, rounds: row?.rounds ?? 0 };
  } catch (error) {
    console.error("Failed to read personal best:", error);
    return null;
  }
}
