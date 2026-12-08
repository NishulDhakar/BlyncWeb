"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play } from "lucide-react";
import { getGame } from "@/games/registry";
import { GAME_INTROS } from "./intros";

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
    <section aria-label={`How to play ${game?.name ?? ""}`} className="mx-auto w-full max-w-xl rounded-2xl border border-border bg-card p-5 text-card-foreground sm:p-8">
      <p className="text-xs font-bold uppercase tracking-widest text-primary">How it works</p>
      <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight">{intro.goal}</h2>

      <ol className="mt-5 space-y-3">
        {intro.steps.map((step, i) => (
          <li key={step} className="flex gap-3 text-sm leading-6 text-muted-foreground">
            <span aria-hidden="true" className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent font-heading text-xs font-bold text-accent-foreground">{i + 1}</span>
            <span>{step}</span>
          </li>
        ))}
      </ol>

      {intro.example && (
        <div className="mt-5 rounded-xl bg-muted p-4">
          <p className="text-xs font-medium text-muted-foreground">{intro.example.caption}</p>
          <pre className="mt-2 overflow-x-auto font-mono text-sm font-semibold leading-6 text-foreground">{intro.example.lines.join("\n")}</pre>
        </div>
      )}

      <dl className="mt-5 grid grid-cols-3 gap-2">
        {intro.facts.map((fact) => (
          <div key={fact.label} className="rounded-xl border border-border px-3 py-2.5 text-center">
            <dt className="text-[11px] font-medium text-muted-foreground">{fact.label}</dt>
            <dd className="mt-0.5 text-sm font-semibold">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <button type="button" autoFocus onClick={() => setStage("countdown")} className="game-button game-button-primary mt-6 w-full">
        <Play aria-hidden="true" className="size-4" />
        Start
      </button>
      <p className="mt-2 hidden text-center text-xs text-muted-foreground sm:block">or press Enter</p>
    </section>
  );
}
