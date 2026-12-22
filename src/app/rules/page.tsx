import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { groupByCompany } from "@/games/companies";
import { liveGames } from "@/games/registry";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Cognitive Game Rules and Practice Guides",
  description: "Learn Switch, Grid, Digit, Motion and reasoning game rules. Explore free examples and solving tips before starting timed practice with Blync Pro.",
  alternates: { canonical: `${siteConfig.url}/rules` },
};

export default function RulesIndexPage() {
  const groups = groupByCompany(liveGames().filter((game) => game.hasRulesPage));
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 py-12 sm:px-6">
      <Link href="/games" className="inline-flex min-h-11 items-center text-sm text-muted-foreground hover:text-foreground">← Back to games</Link>
      <header className="mb-8 mt-6 max-w-2xl">
        <BookOpen aria-hidden="true" className="mb-4 size-7 text-muted-foreground" />
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Game rules and practice guides</h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground">Understand the rules before a timed round. These guides are free to read. Switch Challenge is free to play with an account; the other timed games need Blync Pro.</p>
      </header>
      {groups.map(({ slug, label, games }) => (
        <section key={slug} aria-labelledby={`${slug}-rules`} className="mb-12">
          <h2 id={`${slug}-rules`} className="mb-4 text-2xl font-bold tracking-tight">{label}</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {games.map((game) => (
              <li key={game.slug}>
                <Link href={`/rules/${game.slug}`} className="flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:bg-accent">
                  <h3 className="text-lg font-semibold">{game.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-7 text-muted-foreground">{game.tagline}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium">Read guide <ArrowRight aria-hidden="true" className="size-4" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
