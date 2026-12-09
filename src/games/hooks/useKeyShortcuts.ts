"use client";

import { useEffect, useRef } from "react";

/**
 * Keyboard shortcuts for a game. The handler always sees the latest props and
 * state, is skipped while typing in a form field, and ignores modifier combos
 * so browser shortcuts keep working.
 */
export function useKeyShortcuts(handler: (event: KeyboardEvent) => void, enabled = true) {
  const latest = useRef(handler);
  latest.current = handler;

  useEffect(() => {
    if (!enabled) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      latest.current(event);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [enabled]);
}
