'use client';

import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import GameSession from '@/games/shell/GameSession';
import { GameFeedback, GameResultScreen, GameStartScreen } from '@/games/shell/GameScreens';
import type { ColorItem } from '@/app/(app)/memory-game/recall-challenge/gameLogic';

interface Props {
  level: number;
  gameState: string;
  colors: ColorItem[];
  target: ColorItem | null;
  onSelect: (id: number) => void;
  score: number;
  streak: number;
  gridCols: number;
  selectedId: number | null;
  isCorrect: boolean | null;
  resetGame: () => void;
  startGame: () => void;
  lives: number;
  timer: string;
}

export default function MemoryChallengeFirstUI({ level, gameState, colors, target, onSelect, score, streak, gridCols, selectedId, isCorrect, resetGame, startGame, lives, timer }: Props) {
  if (gameState === 'idle') return <GameStartScreen title="Recall the colours" description="Remember the colour at each position. Once the cards turn over, select the position of the requested colour." onStart={startGame} />;
  if (gameState === 'game_over') return <GameResultScreen score={score} onRestart={resetGame} />;
  return (
    <GameSession level={level} score={score} streak={streak} lives={lives} timer={timer} instruction={gameState === 'memorizing' ? 'Memorise the colours and their positions.' : `Select the position of ${target?.colorName ?? 'the target colour'}.`}>
      <GameFeedback active={gameState === 'result'} correct={isCorrect} />
      <div className="mx-auto grid w-full max-w-2xl gap-3 sm:gap-4" style={{ gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))` }}>
        {colors.map((item, index) => {
          const isSelected = selectedId === item.id;
          const showResult = gameState === 'result';
          const revealed = gameState === 'memorizing' || (showResult && (item.id === target?.id || isSelected));
          return <motion.button key={item.id} type="button" onClick={() => onSelect(item.id)} disabled={gameState !== 'selecting'} aria-label={revealed ? `Position ${index + 1}: ${item.colorName}` : `Select position ${index + 1}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} whileTap={gameState === 'selecting' ? { scale: .98 } : {}} className={cn('relative aspect-square overflow-hidden rounded-2xl border border-border shadow-sm transition-colors', gameState === 'selecting' && 'hover:border-primary', showResult && item.id === target?.id && 'ring-2 ring-success', showResult && isSelected && !isCorrect && 'ring-2 ring-danger')}>
            <div className={cn('absolute inset-0 transition-colors duration-300', revealed ? item.twClass : 'bg-muted')} />
            {!revealed && <span aria-hidden="true" className="relative text-lg font-medium text-muted-foreground">{index + 1}</span>}
            {showResult && item.id === target?.id && <Check aria-hidden="true" className="absolute inset-0 m-auto size-8 text-white drop-shadow" />}
            {showResult && isSelected && !isCorrect && <X aria-hidden="true" className="absolute inset-0 m-auto size-8 text-white drop-shadow" />}
          </motion.button>;
        })}
      </div>
    </GameSession>
  );
}
