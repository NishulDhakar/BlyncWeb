"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { gamesData } from "@/data/BlogData";
import { Gamepad2, Shuffle, Brain, Eye, Grid2X2, MoveRight, Hash, Github, Crown, BookOpen } from "lucide-react";
import BackToDashboard from "@/components/common/BackToDashboard";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { useUser } from "@/context/UserContext";

const GAME_IMAGES: Record<number, string> = {
  5: "/switch.png",
  1: "/deductive.png",
  2: "/games/inductive.png",
  3: "/grid.png",
  4: "/games/motion.png",
  6: "/digit.png",
};

const GAME_ICONS: Record<number, React.ReactNode> = {
  5: <Shuffle className="w-5 h-5 text-white" />,
  1: <Brain className="w-5 h-5 text-white" />,
  2: <Eye className="w-5 h-5 text-white" />,
  3: <Grid2X2 className="w-5 h-5 text-white" />,
  4: <MoveRight className="w-5 h-5 text-white" />,
  6: <Hash className="w-5 h-5 text-white" />,
};

/** Visitors without Pro go to the free guide, which links on to play and pricing. */
const guideHref = (playLink: string) => playLink.replace("/play/", "/games/cognitive/");

export default function CapgeminiClient() {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const user = useUser();
  const isPro = user?.isPro ?? false;

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] left-[-10%] w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[140px]" />
      </div>

      <div className="container mx-auto max-w-5xl px-4 py-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <BackToDashboard />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 mt-12"
        >
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-6 md:mb-8 px-2">
            Capgemini Game Based Aptitude Test — Practice &amp; Prep 2026
          </h1>

          <div className="max-w-3xl mx-auto p-6 rounded-2xl bg-card/40 backdrop-blur-md border border-border/50 shadow-sm text-left">
            <p className="text-muted-foreground text-lg leading-relaxed">
              Capgemini uses a{" "}
              <strong className="text-foreground">game-based aptitude round</strong> in campus
              hiring. Instead of written questions you play short timed games that test logic,
              memory, planning and mental maths. The games you get can vary, so learn the rules of
              all six below before you practise against the clock.
            </p>
            <div className="mt-4 pt-4 border-t border-border/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <Button asChild size="sm" variant="default" className="gap-2">
                <Link href="/games/cognitive">
                  <Gamepad2 className="w-4 h-4" /> Practice Games
                </Link>
              </Button>
              <Button asChild size="sm" variant="outline" className="border-sky-500/30 hover:border-sky-500/50 hover:bg-sky-500/10 text-sky-500 gap-2">
                <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4" /> Start Repo Locally
                </a>
              </Button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-6"
        >
          <h2 className="text-2xl font-bold tracking-tight text-foreground mb-2">
            Available Practice Games
          </h2>
          <p className="text-muted-foreground text-base">
            Pick a game to read its guide. Every guide is free and covers the rules, a worked example and common mistakes.
          </p>
        </motion.div>

        <div ref={ref} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {gamesData.map((game, index) => {
            const words = game.name.trim().split(" ");
            const lastWord = words.pop() ?? "";
            const firstName = words.join(" ");

            return (
              <motion.div
                key={game.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
                <Link
                  href={isPro ? game.playLink : guideHref(game.playLink)}
                  className="group block relative h-[360px] w-full overflow-hidden rounded-3xl"
                >
                  <Image
                    src={GAME_IMAGES[game.id] ?? "/games/comingsoon.png"}
                    alt={game.name}
                    fill
                    priority={index < 3}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />
                  
                  {/* Pro Badge */}
                  <div className="absolute top-4 right-4 z-20">
                    <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-500/20 px-2.5 py-0.5 text-xs font-semibold text-amber-300 backdrop-blur-md">
                      <Crown className="w-3 h-3" /> Pro
                    </span>
                  </div>

                  <div className="absolute inset-0 flex flex-col items-center">
                    <div className="flex-1 flex items-center justify-center">
                      <div className="p-3 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm">
                        {GAME_ICONS[game.id]}
                      </div>
                    </div>
                    <div className="w-full px-6 pb-6 text-center">
                      <h3 className="text-2xl font-semibold text-white leading-tight mb-2">
                        {firstName && <span>{firstName} </span>}
                        <span className="font-light italic">{lastWord}</span>
                      </h3>
                      <p className="text-sm text-white/65 leading-relaxed line-clamp-2 mb-5">
                        {game.description}
                      </p>
                      <span
                        className={cn(
                          "inline-flex items-center justify-center gap-1.5 px-7 py-2.5 rounded-full text-sm font-medium backdrop-blur-sm shadow-md transition-all duration-200 group-hover:scale-105",
                          isPro
                            ? "bg-white/85 text-gray-900 group-hover:bg-white"
                            : "bg-amber-500/20 text-amber-300 border border-amber-500/40 group-hover:bg-amber-500/30"
                        )}
                      >
                        {!isPro && <BookOpen className="w-3.5 h-3.5" />}
                        {isPro ? "Play Now" : "Read free guide"}
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-sky-500/10 via-indigo-500/5 to-purple-500/10 border border-sky-500/20 backdrop-blur-md shadow-lg text-center flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="text-left">
            <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">
              Start the repo locally
            </h3>
            <p className="text-muted-foreground text-sm md:text-base max-w-xl">
              Clone the BlyncWeb repo and run it locally for free access to all games.
            </p>
          </div>
          <Button asChild size="lg" className="shrink-0 bg-sky-500 hover:bg-sky-600 text-white font-semibold rounded-2xl shadow-md transition-all duration-300 hover:scale-105 gap-2">
            <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer">
              <Github className="w-5 h-5" /> Open GitHub Repo
            </a>
          </Button>
        </motion.div>

        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-16 pt-10 border-t border-border/40"
        >
          <h2 className="text-2xl font-bold tracking-tight text-foreground mb-3">
            How Capgemini&apos;s Gaming Round Works
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed max-w-3xl">
            You play a set of short games one after another, each with its own rules and timer.
            Switch and Deductive Challenge test logic, Grid Challenge tests memory, Motion Challenge
            tests planning, Digit Challenge tests mental maths and Inductive Challenge tests pattern
            finding. The number of games, the timing and the cut-off can change between hiring
            drives, so follow your assessment invitation. Blync is an independent practice site and
            is not connected to Capgemini.
          </p>
          <p className="mt-4 text-base text-muted-foreground">
            Read next:{" "}
            <Link href="/blog/complete-guide-capgemini-cognitive-games" className="underline underline-offset-4 hover:text-foreground">complete guide to Capgemini cognitive games</Link>
            {" · "}
            <Link href="/Capgemini/capgemini-game-based-aptitude-test-questions" className="underline underline-offset-4 hover:text-foreground">question types for each game</Link>
            {" · "}
            <Link href="/rules" className="underline underline-offset-4 hover:text-foreground">rules for every game</Link>
          </p>
        </motion.section>
      </div>
    </div>
  );
}


