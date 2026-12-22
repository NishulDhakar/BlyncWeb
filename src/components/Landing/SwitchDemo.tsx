"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, RotateCcw, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { generateSwitchPuzzle } from "@/games/switch-challenge/logic";

const ROUNDS = 5;
const NEXT_DELAY_MS = 1100;
/** Misses stay up longer so the right answer can be read. */
const NEXT_DELAY_WRONG_MS = 2200;

type DemoPuzzle = Pick<ReturnType<typeof generateSwitchPuzzle>, "input" | "output" | "options" | "answer">;

// The first puzzle is fixed so the server and the browser draw the same thing.
const FIRST: DemoPuzzle = {
  input: ["A", "C", "F", "B"],
  output: ["B", "A", "F", "C"],
  options: ["2 4 1 3", "4 1 3 2", "3 1 2 4", "1 3 4 2"],
  answer: "4 1 3 2",
};

/** Skips "1 2 3 4", where nothing moves and there is nothing to work out. */
function nextPuzzle(): DemoPuzzle {
  let puzzle = generateSwitchPuzzle(1);
  while (puzzle.answer === "1 2 3 4") puzzle = generateSwitchPuzzle(1);
  return puzzle;
}

function Tiles({ label, values }: { label: string; values: readonly string[] }) {
  return (
    <div className="min-w-0 flex-1">
      <p className="mb-1.5 text-xs font-medium text-muted-foreground">{label}</p>
      <div className="grid grid-cols-4 gap-1 sm:gap-1.5">
        {values.map((value, i) => (
          <span key={i} className="flex h-10 items-center justify-center rounded-lg bg-secondary font-mono text-base font-bold text-foreground sm:h-12 sm:text-lg">{value}</span>
        ))}
      </div>
    </div>
  );
}

/**
 * Five real Switch puzzles on the home page, no account needed. The fastest way
 * to explain a game is to let people play it.
 */
export default function SwitchDemo() {
  const [round, setRound] = useState(1);
  const [puzzle, setPuzzle] = useState<DemoPuzzle>(FIRST);
  const [selected, setSelected] = useState<string | null>(null);
  const [marks, setMarks] = useState<boolean[]>([]);
  const [seconds, setSeconds] = useState<number | null>(null);
  const startedAt = useRef<number | null>(null);
  const reduce = useReducedMotion();

  const answered = selected !== null;
  const done = seconds !== null;
  const score = marks.filter(Boolean).length;
  const isCorrect = answered && marks[marks.length - 1];

  useEffect(() => {
    if (!answered || done) return;
    const t = setTimeout(() => {
      if (round >= ROUNDS) {
        setSeconds(Math.max(1, Math.round((Date.now() - (startedAt.current ?? Date.now())) / 1000)));
        return;
      }
      setPuzzle(nextPuzzle());
      setSelected(null);
      setRound((n) => n + 1);
    }, isCorrect ? NEXT_DELAY_MS : NEXT_DELAY_WRONG_MS);
    return () => clearTimeout(t);
  }, [answered, done, round, isCorrect]);

  function pick(option: string) {
    if (answered) return;
    startedAt.current ??= Date.now();
    setSelected(option);
    setMarks((all) => [...all, option === puzzle.answer]);
  }

  function restart() {
    startedAt.current = null;
    setPuzzle(nextPuzzle());
    setSelected(null);
    setMarks([]);
    setSeconds(null);
    setRound(1);
  }

  return (
    <section aria-label="Try the Switch Challenge" className="relative mx-auto w-full max-w-md">
      <div aria-hidden="true" className="absolute -inset-4 -z-10 rounded-[2rem] bg-primary/10" />
      <div className="flex min-h-[25.5rem] flex-col rounded-3xl border border-border bg-card p-4 shadow-[0_24px_60px_-30px_rgb(15_40_90/0.35)] sm:min-h-[27rem] sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-heading text-base font-bold">{done ? "Your score" : "Try it now"}</h2>
          <div role="img" aria-label={`${marks.length} of ${ROUNDS} answered, ${score} correct`} className="flex gap-1.5">
            {Array.from({ length: ROUNDS }, (_, i) => (
              <span key={i} className={cn("flex size-6 items-center justify-center rounded-full transition-colors", marks[i] === undefined ? (i === round - 1 && !done ? "border-2 border-primary" : "bg-secondary") : marks[i] ? "bg-success text-success-ink" : "bg-danger/25 text-danger-ink")}>
                {marks[i] === undefined ? null : marks[i] ? <Check aria-hidden="true" className="size-3.5" strokeWidth={3} /> : <X aria-hidden="true" className="size-3.5" strokeWidth={3} />}
              </span>
            ))}
          </div>
        </div>

        {done ? (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <motion.p initial={reduce ? false : { scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 320, damping: 18 }} className="font-heading text-6xl font-bold tabular-nums">
              {score}<span className="text-3xl text-muted-foreground"> / {ROUNDS}</span>
            </motion.p>
            <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">
              {score === ROUNDS
                ? `All correct in ${seconds} seconds. The real round lasts 3 minutes and starts chaining two operators.`
                : score >= 3
                  ? `${seconds} seconds. You have the idea. Now try it for 3 minutes with a clock on every question.`
                  : `${seconds} seconds. It gets easier quickly: read the output, then find each symbol's position in the input.`}
            </p>
            <Button asChild size="lg" className="mt-6 h-12 w-full rounded-xl text-base font-semibold">
              <Link href="/play/switch-challenge">Play the full round free<ArrowRight aria-hidden="true" /></Link>
            </Button>
            <button type="button" onClick={restart} className="mt-2 inline-flex min-h-11 items-center gap-2 px-3 text-sm font-semibold text-muted-foreground hover:text-foreground">
              <RotateCcw aria-hidden="true" className="size-4" />Try these again
            </button>
          </div>
        ) : (
          <motion.div key={round} initial={reduce || round === 1 ? false : { opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.22 }} className="flex flex-1 flex-col">
            <p className="mt-4 text-sm font-medium leading-6">Which code turns the input into the output?</p>
            <div className="mt-4 flex items-end gap-3 sm:gap-4">
              <Tiles label="Input" values={puzzle.input} />
              <ArrowRight aria-hidden="true" className="mb-3 size-4 shrink-0 text-muted-foreground sm:mb-4" />
              <Tiles label="Output" values={puzzle.output} />
            </div>
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              {puzzle.options.map((option) => {
                const isAnswer = option === puzzle.answer;
                return (
                  <button
                    key={option}
                    type="button"
                    disabled={answered}
                    onClick={() => pick(option)}
                    className={cn(
                      "h-13 rounded-xl border-2 font-mono text-base font-bold tracking-widest transition-[background-color,border-color,transform] duration-150",
                      !answered && "cursor-pointer border-border bg-card hover:border-primary hover:bg-accent active:scale-[0.97]",
                      answered && isAnswer && "border-success bg-success/20 text-success-ink",
                      answered && !isAnswer && option === selected && "border-danger bg-danger/15 text-danger-ink",
                      answered && !isAnswer && option !== selected && "border-border opacity-45",
                    )}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
            <p aria-live="polite" className={cn("mt-auto pt-4 text-sm leading-6", answered ? "font-semibold" : "text-muted-foreground", answered && (isCorrect ? "text-success-ink" : "text-danger-ink"))}>
              {!answered
                ? round === 1
                  ? "Hint: B is the 4th input symbol, so the code starts with 4."
                  : "Each digit is a position in the input."
                : isCorrect ? "Correct." : `The answer was ${puzzle.answer}: ${puzzle.answer.split(" ").map((d) => puzzle.input[Number(d) - 1]).join(", ")}.`}
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
