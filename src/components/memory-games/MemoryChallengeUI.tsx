'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import ResultCard from '../common/Result';
import { useRouter } from 'next/navigation';
import { GameStartScreen } from '@/games/shell/GameScreens';
import type { CardType } from '@/features/memory-challenge/types';

interface Props {
    cards: CardType[];
    onCardClick: (id: string) => void;
    gameState: string;
    gameStatus: 'playing' | 'results'; // Aligning with other games if needed, but here we use gameState string from page
    score: number;
    streak: number;
    moves: number;
    matchedPairs: number;
    resetGame: () => void;
    gridCols: number;
    timeLeft: number; // Added to pass to result if needed or for visuals (though GamePage handles main timer)
    startGame: () => void;
}

const MemoryChallengeUI: React.FC<Props> = ({
    cards,
    onCardClick,
    gameState,
    score,
    resetGame,
    gridCols,
    matchedPairs,
    moves,
    startGame
}) => {
    const router = useRouter();

    if (gameState === 'idle') {
        return <GameStartScreen title="Find the matching pairs" description="Turn over two cards at a time. Remember the colours and symbols to find every matching pair before time runs out." onStart={startGame} />;
    }

    if (gameState === 'game_over') {
        return (
            <ResultCard
                correct={matchedPairs}
                wrong={moves - matchedPairs}
                score={score}
                resetGame={resetGame}
                onCheckRank={() => router.push("/dashboard/leaderboard")}
            />
        );
    }

    return (
        <div className="w-full max-w-4xl mx-auto pb-4">

            {/* Grid */}
            <motion.div
                layout
                className="grid gap-3 sm:gap-4 mx-auto perspective-1000"
                style={{
                    gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))`, // This might need manual overrides for pure CSS responsiveness on very small screens, but dynamic is fine for now
                    maxWidth: '640px'
                }}
            >
                <AnimatePresence>
                    {cards.map((card) => (
                        <Card
                            key={card.id}
                            card={card}
                            onClick={onCardClick}
                        />
                    ))}
                </AnimatePresence>
            </motion.div>
        </div>
    );
};

// --- Subcomponent: Card ---

interface CardProps {
    card: CardType;
    onClick: (id: string) => void;
}

const Card = ({ card, onClick }: CardProps) => {
    return (
        <motion.button
            type="button"
            aria-label={card.isMatched ? "Matched card" : card.isFlipped ? "Revealed card" : "Reveal card"}
            aria-pressed={card.isFlipped}
            disabled={card.isMatched || card.isFlipped}
            layout
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative aspect-square cursor-pointer active:scale-95 transition-transform duration-200"
            onClick={() => onClick(card.id)}
            style={{ perspective: 1000 }}
        >
            <motion.div
                className={cn(
                    "w-full h-full relative rounded-2xl shadow-sm border border-border transform-style-3d transition-all duration-500",
                    // card.isMatched ? "opacity-50" : "opacity-100" 
                )}
                animate={{
                    rotateY: card.isFlipped ? 180 : 0,
                }}
                transition={{ type: "spring" as const, stiffness: 260, damping: 20 }}
            >
                {/* Front Face (Hidden initially, Shows Color + Icon) */}
                <div
                    className={cn(
                        "absolute inset-0 w-full h-full rounded-2xl flex items-center justify-center backface-hidden shadow-xl border-2 border-white/20",
                        card.colorClass // Apply the color class
                    )}
                    style={{ transform: "rotateY(180deg)" }}
                >
                    {/* Icon Overlay */}
                    <card.Icon className="w-1/2 h-1/2 text-white/90 drop-shadow-md" />

                    {/* Optional: Add a subtle shine or texture to the color card */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/30 to-transparent pointer-events-none" />
                </div>

                {/* Back Face (Visible, Uniform) */}
                <div className="absolute inset-0 w-full h-full bg-muted rounded-2xl backface-hidden flex items-center justify-center border-2 border-border">
                    {/* Pattern for card back */}
                    <div className="w-full h-full opacity-20 bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:12px_12px]" />
                    <div className="absolute w-8 h-8 rounded-full border-2 border-white/10" />
                </div>
            </motion.div>
        </motion.button>
    );
};

export default MemoryChallengeUI;
