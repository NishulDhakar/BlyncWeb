import { GameResultScreen } from "@/games/shell/GameScreens";
import React, { useState, useEffect, useRef } from 'react';
import MotionChallengeBoard from './board';
import { motionLevels, shuffleLevelIndices, Entity, isValidMove, checkWinPattern, LevelDef } from './logic';
import { ArrowRight, SkipForward, RefreshCw } from 'lucide-react';
import { useGameSounds } from '@/lib/useGameSounds';
import { useKeyShortcuts } from '@/games/hooks/useKeyShortcuts';

interface MotionChallengeUIProps {
    levelIndex: number;
    onLevelComplete: (moves: number) => void;
    onSkipLevel: () => void;
    gameStatus: 'playing' | 'results';
    correct: number;
    wrong: number;
    resetGame: () => void;
}

const MotionChallengeUI: React.FC<MotionChallengeUIProps> = ({
    levelIndex,
    onLevelComplete,
    onSkipLevel,
    gameStatus,
    correct,
    wrong,
    resetGame,
}) => {
    // Shuffle level order once on mount so every session feels different
    const [levelSequence] = useState<number[]>(() =>
        shuffleLevelIndices(motionLevels.length)
    );

    const actualIndex = levelSequence[levelIndex % levelSequence.length];
    const levelDef: LevelDef = motionLevels[actualIndex];

    const [entities, setEntities] = useState<Entity[]>([]);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [movesCount, setMovesCount] = useState<number>(0);
    const [isLevelWon, setIsLevelWon] = useState<boolean>(false);

    const { play } = useGameSounds();
    const prevStatus = useRef(gameStatus);

    useEffect(() => {
        if (gameStatus === 'results' && prevStatus.current !== 'results') play('gameOver');
        prevStatus.current = gameStatus;
    }, [gameStatus, play]);

    useEffect(() => {
        setEntities(JSON.parse(JSON.stringify(levelDef.entities)));
        setSelectedId(null);
        setMovesCount(0);
        setIsLevelWon(false);
    }, [levelDef]);

    const handleSelect = (id: string) => {
        setSelectedId(id);
    };

    const handleMove = (id: string, dx: number, dy: number) => {
        if (isLevelWon || gameStatus !== 'playing') return;

        if (isValidMove(levelDef, entities, id, dx, dy)) {
            const newEntities = entities.map((e) =>
                e.id === id ? { ...e, x: e.x + dx, y: e.y + dy } : e
            );
            setEntities(newEntities);
            setSelectedId(null);
            setMovesCount((m) => m + 1);
            play('move');

            if (checkWinPattern(levelDef, newEntities)) {
                setIsLevelWon(true);
                play('levelWin');
                setTimeout(() => {
                    onLevelComplete(movesCount + 1);
                }, 700);
            }
        }
    };

    const handleResetLevel = () => {
        setEntities(JSON.parse(JSON.stringify(levelDef.entities)));
        setSelectedId(null);
        setMovesCount(0);
    };

    // Arrow keys slide the selected piece; R resets the level.
    useKeyShortcuts((event) => {
        if (gameStatus !== 'playing' || isLevelWon) return;
        const arrows: Record<string, [number, number]> = {
            ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0],
        };
        const delta = arrows[event.key];
        if (delta && selectedId) { event.preventDefault(); handleMove(selectedId, delta[0], delta[1]); }
        else if (event.key.toLowerCase() === 'r') handleResetLevel();
    });

    if (gameStatus === 'results') {
        const finalScore = correct * 4 - wrong;
        return <GameResultScreen score={Math.max(0, finalScore)} correct={correct} wrong={wrong} onRestart={resetGame} />;
    }

    return (
        <div className="flex flex-col items-center w-full">
            {/* Controls row */}
            <div className="w-full max-w-[400px] flex justify-between items-center mb-6 px-2">
                <div className="flex flex-col bg-card px-5 py-2.5 rounded-2xl border border-border">
                    <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest mb-0.5">Moves</span>
                    <span className="text-3xl font-black text-foreground leading-none">{movesCount}</span>
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={handleResetLevel}
                        className="p-3 rounded-2xl bg-card text-foreground/60 border border-border hover:bg-muted hover:text-foreground transition-all duration-200 hover:-translate-y-0.5"
                        title="Reset Level"
                        aria-label="Reset Level"
                    >
                        <RefreshCw className="w-5 h-5" />
                    </button>
                    <button
                        onClick={() => { play('skip'); onSkipLevel(); }}
                        className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-accent border border-border text-primary hover:bg-amber-500/20 hover:text-primary transition-all duration-200 font-bold hover:-translate-y-0.5 text-sm"
                    >
                        Skip <SkipForward className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Board */}
            <div className="relative">
                <MotionChallengeBoard
                    level={levelDef}
                    entities={entities}
                    selectedId={selectedId}
                    onSelect={handleSelect}
                    onMove={handleMove}
                    disabled={isLevelWon}
                />

                {/* Win overlay */}
                {isLevelWon && (
                    <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm rounded-3xl animate-in fade-in duration-300">
                        <div className="bg-emerald-500 text-white px-8 py-5 rounded-2xl shadow-[0_15px_40px_rgba(16,185,129,0.5)] flex items-center gap-4 scale-110 border border-white/20">
                            <span className="font-extrabold text-2xl tracking-wide">Well Done!</span>
                            <ArrowRight className="w-7 h-7" />
                        </div>
                    </div>
                )}
            </div>

            {/* Hint */}
            <p className="mt-5 max-w-[400px] text-center text-sm text-muted-foreground">
                {selectedId ? 'Now pick a direction with the arrows, or swipe the piece.' : 'Swipe a piece to slide it, or tap it and use the arrows.'}
                <span className="hidden md:inline"> Keyboard: arrow keys to move, R to reset.</span>
            </p>
        </div>
    );
};

export default MotionChallengeUI;
