"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Flame } from "lucide-react";

const FIRST_COMBO = 3;

function comboLabel(streak: number) {
  if (streak >= 10) return "Unstoppable";
  if (streak >= 7) return "On fire";
  if (streak >= 5) return "Great run";
  return "Nice streak";
}

/** A short celebration when a streak reaches 3 and on every hit after that. */
export default function ComboBurst({ streak }: { streak: number }) {
  const previous = useRef(streak);
  const [shown, setShown] = useState<number | null>(null);

  useEffect(() => {
    const grew = streak > previous.current;
    previous.current = streak;
    if (!grew || streak < FIRST_COMBO) { setShown(null); return; }
    setShown(streak);
    const t = setTimeout(() => setShown(null), 1100);
    return () => clearTimeout(t);
  }, [streak]);

  return (
    <div aria-live="polite" className="pointer-events-none absolute inset-x-0 top-full z-20 flex justify-center">
      <AnimatePresence>
        {shown !== null && (
          <motion.p
            key={shown}
            initial={{ opacity: 0, scale: 0.6, y: 4 }}
            animate={{ opacity: 1, scale: 1, y: -14 }}
            exit={{ opacity: 0, scale: 0.9, y: -26 }}
            transition={{ type: "spring", stiffness: 480, damping: 22 }}
            className="game-combo flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-bold"
          >
            <Flame aria-hidden="true" className="size-4 fill-current" />
            {comboLabel(shown)}, {shown} in a row
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
