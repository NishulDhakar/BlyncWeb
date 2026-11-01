import React from "react";
import GameShell from "@/games/shell/GameShell";

interface GamePageProps {
  title: string;
  level: number;
  timer: string | number;
  score?: number;
  lives?: number;
  streak?: number;
  children: React.ReactNode;
  extraHeaderContent?: React.ReactNode;
}

/** Compatibility adapter for the original assessment games. */
export default function GamePage({
  title,
  level,
  timer,
  score,
  lives,
  streak,
  children,
  extraHeaderContent,
}: GamePageProps) {
  const normalizedTitle = title.toLowerCase();
  const slug = normalizedTitle.includes("switch")
    ? "switch-challenge"
    : normalizedTitle.replace(/ challenge$/, "-challenge").replace(/\s+/g, "-");
  return (
    <GameShell
      slug={slug}
      title={title}
      level={level}
      timer={timer}
      timerLabel="Session"
      score={score}
      lives={lives}
      streak={streak}
      hud={extraHeaderContent}
    >
      {children}
    </GameShell>
  );
}
