import { GameResultScreen } from "@/games/shell/GameScreens";

interface ResultCardProps {
  correct: number;
  wrong: number;
  resetGame: () => void;
  onCheckRank?: () => void;
  score?: number;
}

export default function ResultCard({ correct, wrong, resetGame, onCheckRank, score }: ResultCardProps) {
  return <GameResultScreen score={score ?? correct} scoreLabel={score === undefined ? "Correct answers" : "Final score"} correct={correct} wrong={wrong} onRestart={resetGame} onCheckRank={onCheckRank} />;
}
