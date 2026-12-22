"use client";

import { useState, useEffect } from "react";
import GamePage from "@/components/common/GamePage";
import MotionChallengeUI from "./ui";
import { formatTime } from "@/lib/gameUtils";
import { saveScore } from "@/features/scoring/actions";

const SESSION_TIME = 240;

export default function MotionGame() {
  const [gameKey, setGameKey] = useState(0);
  const [level, setLevel] = useState(1);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [streak, setStreak] = useState(0);
  const [sessionTime, setSessionTime] = useState(SESSION_TIME);
  const [gameStatus, setGameStatus] = useState<"playing" | "results">("playing");
  const [isScoreSaved, setIsScoreSaved] = useState(false);

  useEffect(() => {
    if (gameStatus === "results" && !isScoreSaved) {
      const finalScore = correct * 4 - wrong;
      saveScore("motion-challenge", Math.max(0, finalScore));
      setIsScoreSaved(true);
    }
  }, [gameStatus, correct, wrong, isScoreSaved]);

  useEffect(() => {
    if (gameStatus !== "playing") return;
    if (sessionTime <= 0) {
      setGameStatus("results");
      return;
    }
    const t = setTimeout(() => setSessionTime((t) => t - 1), 1000);
    return () => clearTimeout(t);
  }, [sessionTime, gameStatus]);

  const handleLevelComplete = () => {
    if (gameStatus !== "playing") return;
    setCorrect((c) => c + 1);
    setStreak((n) => n + 1);
    setLevel((l) => l + 1);
  };

  const handleSkipLevel = () => {
    if (gameStatus !== "playing") return;
    setWrong((w) => w + 1);
    setStreak(0);
    setLevel((l) => l + 1);
  };

  const resetGame = () => {
    setGameKey((k) => k + 1);
    setLevel(1);
    setCorrect(0);
    setWrong(0);
    setStreak(0);
    setSessionTime(SESSION_TIME);
    setGameStatus("playing");
    setIsScoreSaved(false);
  };

  return (
    <>
      <GamePage score={Math.max(0, correct * 4 - wrong)} title="Motion Challenge" level={level} timer={formatTime(sessionTime)} streak={streak}>
        <MotionChallengeUI
          key={gameKey}
          levelIndex={level - 1}
          onLevelComplete={handleLevelComplete}
          onSkipLevel={handleSkipLevel}
          gameStatus={gameStatus}
          correct={correct}
          wrong={wrong}
          resetGame={resetGame}
        />
      </GamePage>
    </>
  );
}
