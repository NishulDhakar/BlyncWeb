import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Check, Flame, Gamepad2, Shapes, Trophy } from "lucide-react";
import { getCachedSession } from "@/lib/auth";
import { cn } from "@/lib/utils";
import { getAchievements, type AchievementGroup } from "@/features/achievements/getAchievements";

export const metadata: Metadata = { title: "Achievements", robots: { index: false } };

const GROUP_ICON: Record<AchievementGroup["id"], typeof Trophy> = {
  rounds: Gamepad2,
  streak: Flame,
  variety: Shapes,
  score: Trophy,
};

export default async function AchievementsPage() {
  const session = await getCachedSession();
  if (!session) redirect("/login");

  const groups = await getAchievements(session.user.id);
  const all = groups.flatMap((group) => group.badges.map((badge) => ({ ...badge, value: group.value })));
  const earned = all.filter((badge) => badge.value >= badge.target).length;
  // The badge with the smallest share left to go.
  const next = all
    .filter((badge) => badge.value < badge.target)
    .sort((a, b) => b.value / b.target - a.value / a.target)[0];

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">Achievements</h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {earned} of {all.length} earned.{next ? ` Closest: ${next.name}, ${next.value} of ${next.target}.` : " You have every badge."}
          </p>
        </div>
        <Link href="/dashboard/games" className="inline-flex min-h-11 items-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">Play a round</Link>
      </header>

      {groups.map((group) => {
        const Icon = GROUP_ICON[group.id];
        return (
          <section key={group.id} aria-labelledby={`${group.id}-heading`}>
            <div className="mb-3 flex items-baseline justify-between gap-4">
              <h2 id={`${group.id}-heading`} className="font-heading text-lg font-bold">{group.title}</h2>
              <p className="text-sm tabular-nums text-muted-foreground">{group.summary}</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-3">
              {group.badges.map((badge) => {
                const done = group.value >= badge.target;
                const percent = Math.min(100, Math.round((group.value / badge.target) * 100));
                return (
                  <li key={badge.name} className={cn("rounded-2xl border bg-card p-5", done ? "border-arcade" : "border-border")}>
                    <div className="flex items-center gap-4">
                      <span className={cn("relative flex size-14 shrink-0 items-center justify-center rounded-full", done ? "bg-arcade text-[#3a2c00]" : "bg-muted text-muted-foreground")}>
                        <Icon aria-hidden="true" className="size-6" />
                        {done && <span className="absolute -bottom-0.5 -right-0.5 flex size-5 items-center justify-center rounded-full bg-success text-[#06281a]"><Check aria-hidden="true" className="size-3" strokeWidth={3} /></span>}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-heading text-base font-bold leading-snug">{badge.name}{done && <span className="sr-only"> (earned)</span>}</h3>
                        <p className="mt-0.5 text-sm leading-5 text-muted-foreground">{badge.goal}</p>
                      </div>
                    </div>
                    {!done && (
                      <div className="mt-4 flex items-center gap-3">
                        <div role="progressbar" aria-label={`${badge.name} progress`} aria-valuenow={group.value} aria-valuemin={0} aria-valuemax={badge.target} className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                          <div className="h-full rounded-full bg-primary" style={{ width: `${percent}%` }} />
                        </div>
                        <span className="text-xs tabular-nums text-muted-foreground">{group.value}/{badge.target}</span>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
