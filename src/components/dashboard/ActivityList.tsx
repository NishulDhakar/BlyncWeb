import Link from "next/link";
import { ArrowRight, Check, History } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ActivityItem {
  id: string;
  title: string;
  score: number;
  timeAgo: string;
  type?: "game" | "mock";
  href?: string;
}

export interface ActivityListProps {
  activities: ActivityItem[];
  className?: string;
}

export function ActivityList({ activities, className }: ActivityListProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-card p-5 sm:p-6",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold tracking-tight text-foreground">
            Recent activity
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">Your latest practice rounds.</p>
        </div>
        <Link
          href="/dashboard/profile"
          className="inline-flex min-h-11 shrink-0 items-center rounded-lg px-1 text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          View all
        </Link>
      </div>

      {activities.length === 0 ? (
        <div className="py-10 text-center">
          <History aria-hidden="true" className="mx-auto mb-4 size-7 text-muted-foreground" />
          <p className="text-sm font-medium text-foreground">A fresh start</p>
          <p className="mx-auto mt-2 max-w-56 text-sm leading-6 text-muted-foreground">
            Your completed practice rounds will appear here.
          </p>
          <Link
            href="/dashboard/games"
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span>Play your first challenge</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      ) : (
        <ul className="mt-5 divide-y divide-border/60">
          {activities.map((item) => (
            <li
              key={item.id}
              className="flex items-start gap-3 py-4 first:pt-0 last:pb-0"
            >
              <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground"><Check aria-hidden="true" className="size-3.5" /></span>
              <div className="min-w-0">
                <p className="text-sm font-medium leading-5 text-foreground">{item.title}</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">Completed · {item.timeAgo}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
