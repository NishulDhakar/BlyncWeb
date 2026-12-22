"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import GameArt from "@/games/art/GameArt";
import { getGame } from "@/games/registry";
import { GAME_INTROS } from "./intros";
import { useRun } from "./RunContext";

type Stage = "intro" | "countdown" | "playing";

/**
 * Holds a timed game back until the player says go. Without this, the clock
 * started the moment the page loaded, before anyone had read the rules.
 *
 *   intro -> (Start / Enter) -> 3, 2, 1 -> the game mounts and its timers begin
 *
 * Games without an entry in GAME_INTROS render straight away.
 */
export default function IntroGate({ slug, children }: { slug: string; children: React.ReactNode }) {
  const intro = GAME_INTROS[slug];
  const game = getGame(slug);
  const [stage, setStage] = useState<Stage>(intro ? "intro" : "playing");
  const [count, setCount] = useState(3);
  const best = useRun()?.best ?? null;

  useEffect(() => {
    if (stage !== "countdown") return;
    if (count <= 0) { setStage("playing"); return; }
    const t = setTimeout(() => setCount((c) => c - 1), 700);
    return () => clearTimeout(t);
  }, [stage, count]);

  useEffect(() => {
    if (stage !== "intro") return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Enter" && !event.repeat) { event.preventDefault(); setStage("countdown"); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [stage]);

  if (stage === "playing" || !intro) return <>{children}</>;

  if (stage === "countdown") {
    return (
      <div role="status" aria-live="assertive" className="flex min-h-[360px] flex-col items-center justify-center gap-3">
        <AnimatePresence mode="wait">
          <motion.span
            key={count}
            initial={{ opacity: 0, scale: 1.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.28 }}
            className="font-heading text-8xl font-bold tabular-nums text-primary"
          >
            {count > 0 ? count : "Go"}
          </motion.span>
        </AnimatePresence>
        <p className="text-sm text-muted-foreground">Get ready</p>
      </div>
    );
  }

  return (
    <section aria-label={`How to play ${game?.name ?? ""}`} className="mx-auto grid w-full max-w-4xl overflow-hidden rounded-2xl border border-border bg-card text-card-foreground md:grid-cols-[1.1fr_1fr]">
      <div className="flex flex-col p-5 sm:p-8">
        <h2 className="text-balance font-heading text-xl font-bold leading-snug tracking-tight sm:text-2xl">{intro.goal}</h2>
        <ol className="mt-5 space-y-3">
          {intro.steps.map((step, i) => (
            <li key={step} className="flex gap-3 text-sm leading-6 text-muted-foreground">
              <span aria-hidden="true" className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent font-heading text-xs font-bold text-accent-foreground">{i + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
        <div className="mt-6 md:mt-auto md:pt-7">
          <button type="button" onClick={() => setStage("countdown")} className="game-button game-button-primary w-full !min-h-13 !text-base">
            <Play aria-hidden="true" className="size-4 fill-current" />
            Start
            <kbd aria-hidden="true" className="ml-1 hidden rounded-md border border-current/40 px-1.5 py-0.5 font-sans text-[11px] font-medium md:inline">Enter</kbd>
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-4 border-t border-border bg-muted/50 p-5 sm:p-8 md:border-l md:border-t-0">
        {intro.example ? (
          <figure>
            <div className="space-y-2.5">
              {intro.example.rows.map((row) => (
                <div key={row.label} className="flex items-center gap-3">
                  <span className="w-16 shrink-0 text-xs font-medium text-muted-foreground">{row.label}</span>
                  <div className="grid flex-1 grid-cols-4 gap-1.5">
                    {row.tiles.map((tile, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.12 * i + (row.label === "Output" ? 0.7 : row.tone ? 0.35 : 0), duration: 0.25 }}
                        className={cn("flex h-11 items-center justify-center rounded-lg font-mono text-lg font-bold", row.tone ? "bg-primary text-primary-foreground" : "border border-border bg-card")}
                      >
                        {tile}
                      </motion.span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <figcaption className="mt-4 text-sm leading-6 text-muted-foreground">{intro.example.caption}</figcaption>
          </figure>
        ) : (
          <div className="overflow-hidden rounded-xl border border-border"><GameArt slug={slug} /></div>
        )}

        <dl className="mt-auto divide-y divide-border text-sm">
          {intro.facts.map((fact) => (
            <div key={fact.label} className="flex items-baseline justify-between gap-4 py-2">
              <dt className="text-muted-foreground">{fact.label}</dt>
              <dd className="text-right font-semibold">{fact.value}</dd>
            </div>
          ))}
          {best !== null && best > 0 && (
            <div className="flex items-baseline justify-between gap-4 py-2">
              <dt className="flex items-center gap-1.5 text-muted-foreground"><Trophy aria-hidden="true" className="size-3.5" />Score to beat</dt>
              <dd className="font-heading text-lg font-bold tabular-nums text-primary">{best}</dd>
            </div>
          )}
        </dl>
      </div>
    </section>
  );
}
