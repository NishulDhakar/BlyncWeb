"use client";

import { useEffect, useRef } from "react";
import { useGameSounds, type GameSound } from "@/lib/useGameSounds";

/**
 * Plays a sound when a piece of game state changes.
 *
 *   useSoundOnChange(phase, (now) => (now === "results" ? "gameOver" : null));
 */
export function useSoundOnChange<T>(value: T, pick: (now: T, before: T) => GameSound | null) {
  const { play } = useGameSounds();
  const before = useRef(value);
  const pickRef = useRef(pick);
  pickRef.current = pick;

  useEffect(() => {
    if (Object.is(before.current, value)) return;
    const sound = pickRef.current(value, before.current);
    before.current = value;
    if (sound) play(sound);
  }, [value, play]);
}
