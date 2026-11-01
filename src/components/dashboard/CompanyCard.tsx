import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { CompanyLogo } from "@/components/dashboard/CompanyLogo";
import type { CompanyEntry } from "@/data/companies";

export interface CompanyCardProps {
  company: CompanyEntry;
  totalGames: number;
  completedGames: number;
  href?: string;
  className?: string;
}

export function CompanyCard({
  company,
  totalGames,
  completedGames,
  href,
  className,
}: CompanyCardProps) {
  const percent = totalGames > 0 ? Math.min(100, Math.round((completedGames / totalGames) * 100)) : 0;
  const targetHref = href || `/dashboard/companies/${company.slug}`;

  return (
    <Link
      href={targetHref}
      className={cn(
        "group flex flex-col justify-between rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40 hover:bg-accent/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
    >
      <div>
        <div className="flex items-center gap-3">
          <CompanyLogo company={company} size="sm" />
          <div className="min-w-0 flex-1">
            <h3 className="text-base font-semibold tracking-tight text-foreground">
              {company.name}
            </h3>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {totalGames} {totalGames === 1 ? "game" : "games"}
            </p>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-muted-foreground">Games practised</span>
            <span className="font-medium text-foreground">
              {completedGames} / {totalGames}
            </span>
          </div>
          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-muted" role="progressbar" aria-label={`${company.name} games practised`} aria-valuemin={0} aria-valuemax={totalGames} aria-valuenow={completedGames}>
            <div
              className="h-full rounded-full bg-primary transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-4 text-sm font-medium text-primary">
        <span>Explore assessment</span>
        <ArrowRight aria-hidden="true" className="size-4" />
      </div>
    </Link>
  );
}
