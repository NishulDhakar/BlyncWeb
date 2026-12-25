import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCachedSession } from "@/lib/auth";
import { getProfileStats } from "@/features/profile/actions";
import { getStreak } from "@/features/streak/actions";
import { getUserIsPro } from "@/lib/subscription";
import { db } from "@/lib/db";
import { subscriptions } from "@/lib/schema";
import { eq, and } from "drizzle-orm";
import ProfileClient from "./ProfileClient";

export const metadata: Metadata = {
  title: "Profile & Progress | Blync",
  robots: { index: false },
};

export default async function ProfilePage() {
  const session = await getCachedSession();
  if (!session) redirect("/register?redirect=/dashboard/profile");

  const [isPro, stats, streak] = await Promise.all([
    getUserIsPro(session.user.id).catch(() => false),
    getProfileStats(session.user.id),
    getStreak(session.user.id).catch(() => ({ currentStreak: 0, longestStreak: 0 })),
  ]);

  let activeSub = null;
  if (isPro) {
    try {
      const [sub] = await db
        .select({ planType: subscriptions.planType, expiresAt: subscriptions.expiresAt })
        .from(subscriptions)
        .where(and(eq(subscriptions.userId, session.user.id), eq(subscriptions.status, "active")))
        .limit(1);
      activeSub = sub ?? null;
    } catch {
      // fallback if DB timeout
    }
  }

  return (
    <ProfileClient
      user={{ ...session.user, isPro }}
      stats={stats}
      streak={streak}
      subscription={activeSub}
    />
  );
}
