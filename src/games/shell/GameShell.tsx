"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CircleHelp, Maximize2, Minimize2, Trophy, Volume2, VolumeX } from "lucide-react";
import { MotionConfig } from "framer-motion";
import Music from "@/components/common/music";
import ThemeToggle from "@/components/common/ThemeToggle";
import { cn } from "@/lib/utils";
import { getGame, relatedGames } from "@/games/registry";
import { useSoundEffectsMuted } from "@/lib/useGameSounds";
import { RunProvider } from "./RunContext";
import GameSession, { type SessionProps } from "./GameSession";
import "./game-theme.css";

const InGameEnvironment = createContext(false);

export interface GameShellProps extends SessionProps {
  slug: string;
  title?: string;
  children: React.ReactNode;
  wide?: boolean;
}

function SoundToggle() {
  const [muted, setMuted] = useSoundEffectsMuted();
  const label = muted ? "Turn sound effects on" : "Turn sound effects off";
  return (
    <button type="button" className="game-icon-button" title={label} aria-label={label} onClick={() => setMuted(!muted)}>
      {muted ? <VolumeX aria-hidden="true" className="size-4" /> : <Volume2 aria-hidden="true" className="size-4" />}
    </button>
  );
}

/** A single arena host for native, memory, and framed games. */
export default function GameShell({ slug, title, children, wide = false, ...session }: GameShellProps) {
  const isNested = useContext(InGameEnvironment);
  const game = getGame(slug);
  const heading = title ?? game?.name ?? slug.split("-").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
  const related = relatedGames(slug).slice(0, 3);
  const root = useRef<HTMLDivElement>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [canFullscreen, setCanFullscreen] = useState(false);
  const [fullscreenError, setFullscreenError] = useState("");

  useEffect(() => {
    if (isNested) return;
    setCanFullscreen(document.fullscreenEnabled);
    const update = () => setFullscreen(document.fullscreenElement === root.current);
    document.addEventListener("fullscreenchange", update);
    return () => document.removeEventListener("fullscreenchange", update);
  }, [isNested]);

  async function toggleFullscreen() {
    try {
      setFullscreenError("");
      if (document.fullscreenElement === root.current) await document.exitFullscreen();
      else await root.current?.requestFullscreen();
    } catch {
      setFullscreenError("Fullscreen is unavailable in this browser.");
    }
  }

  // Older game pages supply their HUD here; their route already owns the host.
  if (isNested) return <GameSession {...session}>{children}</GameSession>;

  return (
    <InGameEnvironment.Provider value={true}>
      <RunProvider slug={slug}>
      <MotionConfig reducedMotion="user">
        <div ref={root} className={cn("game-environment relative mx-auto flex min-h-[calc(100dvh-5rem)] w-full flex-col gap-4 pb-10 pt-20 sm:gap-5 sm:pt-24", wide ? "max-w-6xl" : "max-w-5xl")}>
          {/* One row: way out, what you are playing, and the few controls. */}
          <header className="flex items-center gap-3">
            <Link href="/dashboard/games" className="game-button game-button-secondary !px-3" aria-label="Back to all games"><ArrowLeft aria-hidden="true" className="size-4" /></Link>
            <h1 className="line-clamp-2 min-w-0 flex-1 font-heading text-base font-bold leading-tight tracking-tight sm:text-2xl">{heading}</h1>
            <div className="ml-auto flex items-center gap-0.5 rounded-xl border border-border bg-card p-0.5" role="group" aria-label="Game controls">
              <SoundToggle />
              {/* Phones keep the essentials so the title and controls share one row. */}
              <span className="hidden sm:contents"><Music /></span>
              <ThemeToggle className="!size-10 !rounded-lg !border-0 !bg-transparent text-muted-foreground hover:!bg-muted hover:text-foreground" />
              {canFullscreen && <button type="button" className="game-icon-button max-sm:!hidden" aria-label={fullscreen ? "Exit fullscreen" : "Enter fullscreen"} aria-pressed={fullscreen} onClick={toggleFullscreen}>{fullscreen ? <Minimize2 aria-hidden="true" className="size-4" /> : <Maximize2 aria-hidden="true" className="size-4" />}</button>}
              <details className="relative">
                <summary className="game-icon-button list-none"><CircleHelp aria-hidden="true" className="size-4" /><span className="sr-only">How to play</span></summary>
                <div className="absolute right-0 top-full z-30 mt-2 w-[min(320px,calc(100vw-3rem))] space-y-3 rounded-2xl border border-border bg-card p-5 text-sm leading-6 shadow-lg">
                  <h2 className="font-semibold">How to play</h2>
                  <p className="text-muted-foreground">{game?.seo.faq?.[0]?.answer ?? game?.tagline ?? "Follow the on-screen instructions and use the board controls to complete each round."}</p>
                  <p className="text-xs text-muted-foreground">Session timers continue while these instructions are open.</p>
                </div>
              </details>
              <Link href="/dashboard/leaderboard" className="game-icon-button max-sm:!hidden" aria-label="Leaderboard"><Trophy aria-hidden="true" className="size-4" /></Link>
            </div>
          </header>
          {fullscreenError && <p role="status" className="text-sm text-danger">{fullscreenError}</p>}
          <section aria-label={`${heading} workspace`} className="game-stage relative min-w-0 rounded-3xl border border-border p-4 sm:p-6 lg:p-8">
            <GameSession {...session}>{children}</GameSession>
          </section>
          {related.length > 0 && <nav aria-label="Try another game" className="flex flex-wrap items-center gap-x-5 gap-y-2 px-1 text-sm text-muted-foreground">
            <span className="font-medium">Explore next</span>
            {related.map((item) => <Link key={item.slug} href={`/games/${item.category}/${item.slug}`} className="inline-flex min-h-9 items-center gap-1 hover:text-foreground">{item.name}<ArrowUpRight aria-hidden="true" className="size-3" /></Link>)}
          </nav>}
        </div>
      </MotionConfig>
      </RunProvider>
    </InGameEnvironment.Provider>
  );
}
