"use client";

/**
 * logic2.tsx — Shape-based Switch Challenge
 *
 * Layout (mirrors the Cognizant aptitude image):
 *   ┌──────────────────────────┐
 *   │  INPUT  (4 shape tiles)  │
 *   │       ▼ funnel           │
 *   │  [ 1324 ] [ 3241 ] [ 4312 ]  ← operator choices
 *   │       ▲ funnel           │
 *   │  OUTPUT (4 shape tiles)  │
 *   └──────────────────────────┘
 *
 * Operator semantics — "3241" means:
 *   output[0] = input[2]  (digit 3 → index 2)
 *   output[1] = input[1]  (digit 2 → index 1)
 *   output[2] = input[3]  (digit 4 → index 3)
 *   output[3] = input[0]  (digit 1 → index 0)
 */

import { useCallback, useEffect, useRef, useState } from "react";
import GameSession from "@/games/shell/GameSession";
import { GameFeedback } from "@/games/shell/GameScreens";

// ─── Shape definitions ────────────────────────────────────────────────────────

type ShapeId = "cross" | "circle" | "triangle" | "square";

type Shape = {
  id: ShapeId;
  hex: string;
};

const SHAPES: Shape[] = [
  { id: "cross",    hex: "#29abe2" },
  { id: "circle",   hex: "#6abf45" },
  { id: "triangle", hex: "#f5a623" },
  { id: "square",   hex: "#e8312a" },
];

// ─── Operator pool (all 4! permutations of 1234) ──────────────────────────────

const ALL_OPERATORS = [
  "1234","1243","1324","1342","1423","1432",
  "2134","2143","2314","2341","2413","2431",
  "3124","3142","3214","3241","3412","3421",
  "4123","4132","4213","4231","4312","4321",
];

// ─── Pure logic helpers ───────────────────────────────────────────────────────

function rand(max: number) {
  return Math.floor(Math.random() * max);
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = rand(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Apply operator: output[k] = input[ digit[k] - 1 ] */
function applyOperator(input: Shape[], op: string): Shape[] {
  return op.split("").map((d) => input[Number(d) - 1]);
}

/** Check if selected operator produces the expected output */
function checkAnswer(input: Shape[], output: Shape[], selected: string): boolean {
  return applyOperator(input, selected)
    .map((s) => s.id)
    .join(",") === output.map((s) => s.id).join(",");
}

/** Build one puzzle: random input, random answer, 2 distractors */
function makePuzzle() {
  const input = shuffle(SHAPES);
  const answer = ALL_OPERATORS[rand(ALL_OPERATORS.length)];
  const output = applyOperator(input, answer);
  const options = shuffle([
    answer,
    ...shuffle(ALL_OPERATORS.filter((op) => op !== answer)).slice(0, 2),
  ]);
  return { input, output, answer, options };
}

// ─── Shape SVG (inline, no external assets) ───────────────────────────────────

function ShapeSVG({ shape, size = 44 }: { shape: Shape; size?: number }) {
  const h = size / 2;
  switch (shape.id) {
    case "cross": {
      const arm = size * 0.27, w = size * 0.18;
      return (
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <rect x={h - w / 2} y={h - arm - w / 2} width={w} height={arm * 2 + w} rx={w * 0.4} fill={shape.hex} />
          <rect x={h - arm - w / 2} y={h - w / 2} width={arm * 2 + w} height={w} rx={w * 0.4} fill={shape.hex} />
        </svg>
      );
    }
    case "circle":
      return (
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <circle cx={h} cy={h} r={size * 0.38} fill={shape.hex} />
        </svg>
      );
    case "triangle": {
      const r = size * 0.40;
      const pts = [
        `${h},${h - r}`,
        `${h + r * Math.sin((2 * Math.PI) / 3)},${h - r * Math.cos((2 * Math.PI) / 3)}`,
        `${h + r * Math.sin((4 * Math.PI) / 3)},${h - r * Math.cos((4 * Math.PI) / 3)}`,
      ].join(" ");
      return (
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <polygon points={pts} fill={shape.hex} />
        </svg>
      );
    }
    case "square": {
      const s = size * 0.62;
      return (
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <rect x={(size - s) / 2} y={(size - s) / 2} width={s} height={s} rx={size * 0.07} fill={shape.hex} />
        </svg>
      );
    }
  }
}

// ─── Funnel SVG ───────────────────────────────────────────────────────────────

function Funnel({ direction }: { direction: "down" | "up" }) {
  const W = 120, H = 60;
  const wideW = W, narrowW = 34;
  const topW  = direction === "down" ? wideW : narrowW;
  const botW  = direction === "down" ? narrowW : wideW;
  const topX  = (W - topW) / 2;
  const botX  = (W - botW) / 2;
  const DOTS  = 6;

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      {/* Body */}
      <polygon
        points={`${topX},7 ${topX + topW},7 ${botX + botW},${H - 7} ${botX},${H - 7}`}
        fill="var(--muted)"
      />
      {/* Inner highlight */}
      <polygon
        points={`${topX + 5},10 ${topX + topW - 5},10 ${botX + botW - 5},${H - 10} ${botX + 5},${H - 10}`}
        fill="var(--border)"
        opacity="0.5"
      />
      {/* Top bar */}
      <rect x={topX - 5} y={1} width={topW + 10} height={11} rx={3} fill="var(--border)" />
      {Array.from({ length: DOTS }).map((_, n) => (
        <circle key={n} cx={topX + 4 + n * (topW / (DOTS - 1))} cy={6.5} r={2.8} fill="var(--muted-foreground)" />
      ))}
      {/* Bottom bar */}
      <rect x={botX - 5} y={H - 12} width={botW + 10} height={11} rx={3} fill="var(--border)" />
      {Array.from({ length: DOTS }).map((_, n) => (
        <circle key={n} cx={botX + 4 + n * (botW / (DOTS - 1))} cy={H - 6.5} r={2.8} fill="var(--muted-foreground)" />
      ))}
    </svg>
  );
}

// ─── Shape row ────────────────────────────────────────────────────────────────

function ShapeRow({ shapes }: { shapes: Shape[] }) {
  return (
    <div className="grid w-full max-w-sm grid-cols-4 gap-2 sm:gap-3">
      {shapes.map((shape, i) => (
        <div
          key={`${shape.id}-${i}`}
          className="flex aspect-square min-w-0 items-center justify-center rounded-xl border border-border bg-muted/50"
        >
          <span className="sr-only">Position {i + 1}: {shape.id}</span><span aria-hidden="true"><ShapeSVG shape={shape} size={42} /></span>
        </div>
      ))}
    </div>
  );
}

// ─── Numbers row (operator options on the horizontal pipe) ────────────────────

function NumbersRow({
  options,
  answer,
  selected,
  isAnswered,
  isCorrect,
  onSelect,
}: {
  options: string[];
  answer: string;
  selected: string | null;
  isAnswered: boolean;
  isCorrect: boolean | null;
  onSelect: (op: string) => void;
}) {
  return (
    <div className="relative flex w-full items-center justify-center">
      {/* Horizontal connecting pipe */}
      <div className="absolute inset-0 flex items-center">
        <div className="h-px w-full bg-border" />
      </div>

      {/* Option buttons */}
      <div className="relative z-10 grid w-full grid-cols-3 gap-2 py-2">
        {options.map((op) => {
          const isSelected = selected === op;
          const isRight    = op === answer;

          let cls =
            "min-h-14 min-w-0 rounded-xl border px-2 py-3 text-center font-mono text-xl font-semibold leading-none tracking-wider transition-colors duration-150 ";

          if (!isAnswered) {
            cls += "bg-card border-border text-card-foreground cursor-pointer hover:bg-muted hover:border-ring";
          } else if (isSelected && isCorrect) {
            cls += "bg-success/10 border-success text-success cursor-default";
          } else if (isSelected && !isCorrect) {
            cls += "bg-danger/10 border-danger text-danger cursor-default";
          } else if (!isSelected && isRight && isAnswered) {
            cls += "bg-success/10 border-success text-success cursor-default";
          } else {
            cls += "bg-muted border-border text-muted-foreground opacity-60 cursor-default";
          }

          return (
            <button
              key={op}
              type="button"
              disabled={isAnswered}
              onClick={() => onSelect(op)}
              className={cls}
            >
              {op}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────

export default function ShapeSwitchGame() {
  const [puzzle, setPuzzle]     = useState(() => makePuzzle());
  const [selected, setSelected] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect]   = useState<boolean | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const next = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setPuzzle(makePuzzle());
      setSelected(null);
      setIsAnswered(false);
      setIsCorrect(null);
    }, 1000);
  }, []);

  const handleSelect = useCallback(
    (op: string) => {
      if (isAnswered) return;
      const correct = checkAnswer(puzzle.input, puzzle.output, op);
      setSelected(op);
      setIsAnswered(true);
      setIsCorrect(correct);
      next();
    },
    [isAnswered, puzzle, next]
  );

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  return (
    <GameSession instruction="Select the operator that maps the input positions to the output positions." hud={<span>Continuous practice · A new puzzle follows each answer</span>}>
      <GameFeedback active={isAnswered} correct={isCorrect} />
      <div className="mx-auto flex w-full max-w-xl select-none flex-col items-center rounded-2xl border border-border bg-card p-4 sm:p-7">
        <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Input positions</p>
        <ShapeRow shapes={puzzle.input} />
        <Funnel direction="down" />
        <NumbersRow options={puzzle.options} answer={puzzle.answer} selected={selected} isAnswered={isAnswered} isCorrect={isCorrect} onSelect={handleSelect} />
        <Funnel direction="up" />
        <ShapeRow shapes={puzzle.output} />
        <p className="mt-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Output positions</p>
      </div>
    </GameSession>
  );
}
