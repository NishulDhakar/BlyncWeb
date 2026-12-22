"use client";

import { useEffect, useRef } from "react";
import { useIQTest } from "./useIQTest";
import QuestionCard from "./QuestionCard";
import { motion } from "framer-motion";

import { Clock } from "lucide-react";

interface QuizScreenProps {
    onFinish: (result: any) => void;
}

export default function QuizScreen({ onFinish }: QuizScreenProps) {
    const {
        gameState,
        currentQuestionIndex,
        currentQuestion,
        totalQuestions,
        timeLeft,
        handleAnswer,
        startGame
    } = useIQTest({ onFinish });

    // Format time mm:ss
    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    // Start the timer once on mount; the ref guards against Strict Mode's double effect.
    const startedRef = useRef(false);
    useEffect(() => {
        if (!startedRef.current) {
            startGame();
            startedRef.current = true;
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    if (gameState === 'result') {
        // The parent swaps in the result screen once onFinish fires.
        return null;
    }

    if (!currentQuestion) return <div className="p-10 text-center">Loading Assessment...</div>;

    const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;

    return (
        <div className="w-full max-w-4xl mx-auto px-4 py-6">
            {/* Header Info */}
            <div className="flex items-center justify-between mb-8">
                <div className="flex flex-col">
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Question</span>
                    <div className="text-2xl font-bold text-foreground">
                        {currentQuestionIndex + 1} <span className="text-muted-foreground text-lg">/ {totalQuestions}</span>
                    </div>
                </div>

                <div className={`flex items-center gap-2 px-4 py-2 rounded-lg font-mono font-medium ${timeLeft < 60 ? 'bg-red-500/10 text-red-500 animate-pulse' : 'bg-secondary text-secondary-foreground'}`}>
                    <Clock className="w-4 h-4" />
                    {formatTime(timeLeft)}
                </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden mb-12">
                <motion.div
                    className="h-full bg-primary"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5 }}
                />
            </div>

            {/* Question Card */}
            <QuestionCard
                question={currentQuestion}
                onAnswer={handleAnswer}
            />

            <div className="mt-8 text-center">
                <p className="text-xs text-muted-foreground">
                    Select the best answer. You cannot go back to previous questions.
                </p>
            </div>
        </div>
    );
}
