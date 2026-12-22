"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { getPersonalBest } from "@/features/scoring/actions";

/**
 * What the shell knows about the player and this game: the record to beat, and
 * whether a round has just ended. GameShell owns it, so every game gets a
 * "best" in the HUD and a record check on the results screen without any
 * per-game code.
 */
export interface RunContextValue {
  slug: string;
  /** Highest score so far. Null while loading, for guests, or before round one. */
  best: number | null;
  /** Finished rounds, or null until known. */
  rounds: number | null;
  /** True while the results screen is up. The HUD steps aside then. */
  finished: boolean;
  setFinished: (finished: boolean) => void;
  /** Adds a finished round to the record kept in memory. */
  commit: (score: number) => void;
}

const RunContext = createContext<RunContextValue | null>(null);

export const useRun = () => useContext(RunContext);

export function RunProvider({ slug, children }: { slug: string; children: React.ReactNode }) {
  const [best, setBest] = useState<number | null>(null);
  const [rounds, setRounds] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const played = useRef(false);

  useEffect(() => {
    let live = true;
    void getPersonalBest(slug)
      .then((record) => {
        // A round that finished before this answered already set newer values.
        if (!live || !record || played.current) return;
        setBest(record.best);
        setRounds(record.rounds);
      })
      .catch(() => {});
    return () => { live = false; };
  }, [slug]);

  const commit = useCallback((score: number) => {
    played.current = true;
    setBest((current) => (current === null ? score : Math.max(current, score)));
    setRounds((current) => (current === null ? current : current + 1));
  }, []);

  const value = useMemo(() => ({ slug, best, rounds, finished, setFinished, commit }), [slug, best, rounds, finished, commit]);
  return <RunContext.Provider value={value}>{children}</RunContext.Provider>;
}
