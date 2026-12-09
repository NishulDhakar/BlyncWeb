/**
 * What a player sees before a timed game starts. Written from each game's real
 * rules and constants, so keep these in step with the game's `game.tsx`.
 */
export interface GameIntroConfig {
  /** One sentence: what you are trying to do. */
  goal: string;
  /** Two to four short steps. */
  steps: string[];
  /** Quick facts, shown as small tiles. */
  facts: { label: string; value: string }[];
  /** Optional worked example, shown in a monospace block. */
  example?: { caption: string; lines: string[] };
}

export const GAME_INTROS: Record<string, GameIntroConfig> = {
  "switch-challenge": {
    goal: "Work out which operator turned the input row into the output row.",
    steps: [
      "Each number in the operator says which input symbol to take, in order.",
      "Compare input and output, then tap the operator that matches.",
      "From round 8 two operators are chained, and you pick the second one.",
    ],
    facts: [
      { label: "Per question", value: "20 sec" },
      { label: "Session", value: "3 min" },
      { label: "Score", value: "Correct answers" },
    ],
    example: {
      caption: "Operator 4 1 3 2 takes the 4th, 1st, 3rd and 2nd symbol:",
      lines: ["Input    A C F B", "Operator 4 1 3 2", "Output   B A F C"],
    },
  },
  "digit-challenge": {
    goal: "Fill the blanks with digits so the equation equals the target.",
    steps: [
      "Tap digits 1 to 9 to fill the blanks from left to right.",
      "Each digit can be used only once per question.",
      "Press Submit when every blank is filled. Delete removes the last digit.",
    ],
    facts: [
      { label: "Per question", value: "30 sec" },
      { label: "Session", value: "3 min" },
      { label: "Lives", value: "3 mistakes" },
    ],
  },
  "grid-challenge": {
    goal: "Remember where the dots blinked while you answer symmetry questions.",
    steps: [
      "Watch each dot blink and remember its position.",
      "Between dots, decide quickly whether the figure is symmetrical.",
      "At the end, tap the remembered dots in the order they appeared.",
    ],
    facts: [
      { label: "Lives", value: "3" },
      { label: "Rounds", value: "Get harder" },
      { label: "Score", value: "Recall + symmetry" },
    ],
  },
  "motion-challenge": {
    goal: "Slide the pieces until the ball reaches the hole.",
    steps: [
      "Tap a piece to select it, then use the arrows to slide it.",
      "Pieces only move along their own direction and cannot overlap.",
      "Stuck? Reset the level, or skip it for a small penalty.",
    ],
    facts: [
      { label: "Session", value: "4 min" },
      { label: "Each level", value: "+4 points" },
      { label: "Each skip", value: "-1 point" },
    ],
  },
  "inductive-challenge": {
    goal: "Spot the one figure that does not follow the rule.",
    steps: [
      "Look at the figures and find what most of them share: count, fill or line pattern.",
      "Tap the figure that breaks the pattern.",
      "After each answer the rule is shown, so you learn as you go.",
    ],
    facts: [
      { label: "Per question", value: "30 sec" },
      { label: "Session", value: "3 min" },
      { label: "Score", value: "Correct answers" },
    ],
  },
  "deductive-challenge": {
    goal: "Fill the missing cell so no symbol repeats in its row or column.",
    steps: [
      "Check which symbols already appear in the row and the column of the ? cell.",
      "Pick the option that is missing from both.",
      "Faster answers leave more time for the next question.",
    ],
    facts: [
      { label: "Per question", value: "20 sec" },
      { label: "Session", value: "3 min" },
      { label: "Score", value: "Correct answers" },
    ],
  },
};
