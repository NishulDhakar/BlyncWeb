"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Play } from "lucide-react";
import { useUser } from "@/context/UserContext";
import { liveGames, playHref, seoHref } from "@/games/registry";
import PracticeGuideSection from "@/components/games/PracticeGuideSection";
import { Button } from "@/components/ui/button";
import { isFreeTrialGame } from "@/games/freeTrial";

export interface RuleData {
  title: string;
  description: string;
  howToPlay: string[];
  Solution?: string;
  playLink: string;
}

export default function RulePage({ data }: { data: RuleData }) {
  const user = useUser();
  const game = liveGames().find((entry) => playHref(entry) === data.playLink);
  const free = game ? isFreeTrialGame(game.slug) : false;
  const canPlay = free || Boolean(user?.isPro);
  const guideHref = game ? seoHref(game) : "/games";

  return (
    <main className="min-h-screen bg-background px-4 py-10 text-foreground sm:px-6 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <Link href="/games" className="hover:text-foreground">Games</Link>
          <span aria-hidden="true">/</span>
          <Link href={guideHref} className="hover:text-foreground">{data.title}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-foreground">Rules</span>
        </nav>
        <header className="mb-8">
          <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground"><BookOpen aria-hidden="true" className="size-4" />Free practice guide</p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{data.title}: rules and examples</h1>
          <p className="mt-4 text-base leading-8 text-muted-foreground">{data.description}</p>
        </header>
        <section aria-labelledby="rules-heading" className="rounded-2xl border border-border bg-card p-5 sm:p-7">
          <h2 id="rules-heading" className="mb-5 text-xl font-semibold">How to play</h2>
          <ol className="space-y-4">
            {data.howToPlay.map((step, index) => (
              <li key={step} className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold">{index + 1}</span>
                <span className="text-sm leading-7 text-muted-foreground">{step}</span>
              </li>
            ))}
          </ol>
        </section>
        {game && <PracticeGuideSection slug={game.slug} />}
        {data.Solution && (
          <details className="my-8 rounded-xl border border-border bg-card p-5">
            <summary className="cursor-pointer py-2 font-medium">View the illustrated solution</summary>
            {data.Solution.match(/\.(png|jpg|jpeg)$/i) ? (
              <Image src={data.Solution} alt={`${data.title} worked solution`} width={960} height={540} className="mt-4 h-auto w-full rounded-lg" />
            ) : <p className="mt-4 text-sm leading-7 text-muted-foreground">{data.Solution}</p>}
          </details>
        )}
        <section aria-labelledby="next-heading" className="mt-8 rounded-2xl border border-border bg-secondary/40 p-5 sm:p-7">
          <h2 id="next-heading" className="text-xl font-semibold">Ready for a timed session?</h2>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">{free ? `${data.title} is free to play. You only need an account.` : "This guide is free to read. Timed games require an active Blync Pro subscription. Review the plans before you choose."}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button asChild className="min-h-11"><Link href={canPlay ? data.playLink : "/pricing"}>{canPlay ? <Play aria-hidden="true" className="size-4" /> : <ArrowRight aria-hidden="true" className="size-4" />}{canPlay ? "Start timed practice" : "View Pro plans"}</Link></Button>
            {game && <Button asChild variant="outline" className="min-h-11"><Link href={guideHref}>{data.title} practice page</Link></Button>}
            <Button asChild variant="outline" className="min-h-11"><Link href="/games">Explore other challenges</Link></Button>
          </div>
        </section>
        <p className="mt-7 text-xs leading-6 text-muted-foreground">Blync provides independent practice exercises. Employers may use different assessment formats, rules and timing.</p>
      </div>
    </main>
  );
}
