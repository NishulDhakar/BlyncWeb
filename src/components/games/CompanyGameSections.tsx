import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { groupByCompany } from "@/games/companies";
import GameCard from "./GameCard";

/** One block of game cards per company. Safe in server and client trees. */
export default function CompanyGameSections({ groups }: { groups: ReturnType<typeof groupByCompany> }) {
  return (
    <div className="space-y-14">
      {groups.map(({ slug, label, href, description, games }) => (
        <section key={slug} aria-labelledby={`${slug}-games`}>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b border-border pb-4">
            <div>
              <h2 id={`${slug}-games`} className="font-heading text-2xl font-bold tracking-tight">{label}</h2>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>
            </div>
            {href && (
              <Link href={href} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline">
                About the {label} round <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            )}
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {games.map((game) => <li key={game.slug}><GameCard game={game} showCompany={false} /></li>)}
          </ul>
        </section>
      ))}
    </div>
  );
}
