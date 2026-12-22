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
  /** Optional worked example, drawn as rows of tiles beside the steps. */
  example?: { caption: string; rows: { label: string; tiles: string[]; tone?: "operator" }[] };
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
      rows: [
        { label: "Input", tiles: ["A", "C", "F", "B"] },
        { label: "Operator", tiles: ["4", "1", "3", "2"], tone: "operator" },
        { label: "Output", tiles: ["B", "A", "F", "C"] },
      ],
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
  "bubble-math": {
    goal: "Solve each bubble, then pop them in the order asked for.",
    steps: [
      "Check the order first: lowest to highest, or highest to lowest.",
      "Work out the value of every bubble in your head.",
      "Pop them in order. A wrong pop or a timeout costs one life.",
    ],
    facts: [
      { label: "First rounds", value: "18 sec each" },
      { label: "Lives", value: "3" },
      { label: "Each round", value: "+10 points" },
    ],
  },
  "grid-puzzle": {
    goal: "Remember the dots in order while mirror questions try to distract you.",
    steps: [
      "Watch a dot blink and remember where it was.",
      "Answer a quick question: is the right pattern a mirror of the left?",
      "After the last dot, tap all of them back in the same order.",
    ],
    facts: [
      { label: "Lives", value: "3" },
      { label: "Dots to recall", value: "3, up to 8" },
      { label: "Each dot", value: "+10 points" },
    ],
  },
  "path-finder": {
    goal: "Turn the arrows until the rocket has a clear path to the pin.",
    steps: [
      "Tap a 3x3 block of the board to select it.",
      "Rotate the block, or change the direction of its arrows.",
      "Press the check button when the route runs from rocket to pin.",
    ],
    facts: [
      { label: "Time", value: "Per board" },
      { label: "Each board", value: "+80 and bonuses" },
      { label: "Failed check", value: "-5 points" },
    ],
  },
  "key-and-door": {
    goal: "Collect the key and reach the door through walls you cannot see.",
    steps: [
      "Move one cell at a time with the arrow keys or the on-screen arrows.",
      "Some sides are locked. Hit one and you go back to the start of the level.",
      "Remember the safe moves, take the key, then head for the door.",
    ],
    facts: [
      { label: "Levels", value: "5" },
      { label: "Each key", value: "+15 points" },
      { label: "Locked side", value: "-8 points" },
    ],
  },
  "shape-switch-challenge": {
    goal: "Find the code that reorders the top shapes into the bottom shapes.",
    steps: [
      "Each digit says which top shape comes next. 3241 starts with the 3rd shape.",
      "Pick the code that gives the bottom row.",
      "Answer quickly. The faster you go, the more puzzles you see.",
    ],
    facts: [
      { label: "Per question", value: "20 sec" },
      { label: "Session", value: "3 min" },
      { label: "Score", value: "Correct answers" },
    ],
  },
  "motion-challenge-advanced": {
    goal: "Clear a path and bring the red ball to the hole in as few moves as you can.",
    steps: [
      "Drag a piece, or tap it and use the arrows.",
      "Blocks only slide along their own track.",
      "Finish close to the target number of moves for bonus points.",
    ],
    facts: [
      { label: "Session", value: "4 min" },
      { label: "Boards", value: "10" },
      { label: "Each board", value: "+10 and bonus" },
    ],
  },
};
