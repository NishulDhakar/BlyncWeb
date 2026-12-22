import Link from "next/link";
import { Github, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import BackToDashboard from "@/components/common/BackToDashboard";
import GameCard from "@/components/games/GameCard";
import { liveGames } from "@/games/registry";
import { siteConfig } from "@/config/site";

const capgeminiGames = liveGames().filter((game) => game.company === "capgemini");

export default function CapgeminiClient() {
  return (
    <div className="mx-auto min-h-screen max-w-6xl px-4 pb-10 pt-24 sm:px-6">
      <BackToDashboard />
      <header className="mb-12 mt-8 max-w-3xl">
        <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-5xl">
          Capgemini Game Based Aptitude Test — Practice &amp; Prep 2026
        </h1>
        <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">
          Capgemini uses a{" "}
          <strong className="text-foreground">game-based aptitude round</strong> in campus
          hiring. Instead of written questions you play short timed games that test logic,
          memory, planning and mental maths. The games you get can vary, so learn the rules of
          the games below before you practise against the clock.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" className="h-12 rounded-xl px-6 text-base font-semibold">
            <Link href="/play/switch-challenge"><Play aria-hidden="true" className="fill-current" />Play Switch Challenge free</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 rounded-xl px-6 text-base font-semibold">
            <Link href="/games/cognitive">All cognitive games</Link>
          </Button>
        </div>
      </header>

      <section aria-labelledby="capgemini-games-heading">
        <h2 id="capgemini-games-heading" className="font-heading text-2xl font-bold tracking-tight">Available Practice Games</h2>
        <p className="mb-6 mt-2 max-w-3xl text-base leading-7 text-muted-foreground">
          Pick a game to play it or read its guide. Every guide is free and covers the rules, a worked example and common mistakes.
        </p>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capgeminiGames.map((game) => <li key={game.slug}><GameCard game={game} showCompany={false} /></li>)}
        </ul>
      </section>

      <section className="mt-16 border-t border-border pt-10">
        <h2 className="font-heading text-2xl font-bold tracking-tight">How Capgemini&apos;s Gaming Round Works</h2>
        <p className="mt-3 max-w-3xl text-base leading-7 text-muted-foreground">
          You play a set of short games one after another, each with its own rules and timer.
          Switch and Deductive Challenge test logic, Grid Challenge tests memory, Motion Challenge
          tests planning, Digit Challenge tests mental maths and Inductive Challenge tests pattern
          finding. The number of games, the timing and the cut-off can change between hiring
          drives, so follow your assessment invitation. Blync is an independent practice site and
          is not connected to Capgemini.
        </p>
        <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground">
          Read next:{" "}
          <Link href="/blog/complete-guide-capgemini-cognitive-games" className="underline underline-offset-4 hover:text-foreground">complete guide to Capgemini cognitive games</Link>
          {" · "}
          <Link href="/Capgemini/capgemini-game-based-aptitude-test-questions" className="underline underline-offset-4 hover:text-foreground">question types for each game</Link>
          {" · "}
          <Link href="/rules" className="underline underline-offset-4 hover:text-foreground">rules for every game</Link>
        </p>
      </section>

      <section className="mt-12 flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-heading text-lg font-bold">Start the repo locally</h3>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">Clone the BlyncWeb repo and run it locally for free access to all games.</p>
        </div>
        <Button asChild variant="outline" className="min-h-11 shrink-0 rounded-xl px-5">
          <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer"><Github aria-hidden="true" />Open GitHub Repo</a>
        </Button>
      </section>
    </div>
  );
}
