export interface PracticeGuide {
  title: string;
  prompt: string;
  context: { label: string; value: string }[];
  options: string[];
  correctIndex: number;
  explanation: string;
  steps: string[];
  mistakes: string[];
}

// Original learning examples, intentionally untimed and separate from scored play.
const guides: Record<string, PracticeGuide> = {
  "switch-challenge": {
    title: "Read an operator one position at a time",
    prompt: "Which operator changes A B C D into C B D A?",
    context: [{ label: "Input", value: "A B C D" }, { label: "Target output", value: "C B D A" }],
    options: ["3 2 4 1", "4 2 1 3", "3 4 2 1"],
    correctIndex: 0,
    explanation: "The operator is 3 2 4 1. Take the third input symbol (C), then the second (B), fourth (D) and first (A). This produces C B D A.",
    steps: ["Number the input positions from left to right: A=1, B=2, C=3, D=4.", "Find each output symbol in the original input. C comes from position 3, B from 2, D from 4 and A from 1.", "Check all four positions. On a two-operator puzzle, apply the second operator to the intermediate row, not the original input."],
    mistakes: ["Reading an operator as the destination of each input instead of the source for each output slot.", "Applying both operators to the original input when the puzzle has two layers."],
  },
  "digit-challenge": {
    title: "Use multiplication before addition",
    prompt: "Which arrangement fills the blanks to make 17? Use each available digit once.",
    context: [{ label: "Equation", value: "_ × _ + _ = 17" }, { label: "Available digits", value: "2, 3, 5" }],
    options: ["2 × 5 + 3", "3 × 5 + 2", "2 × 3 + 5"],
    correctIndex: 1,
    explanation: "3 × 5 + 2 = 15 + 2 = 17. The other options give 13 and 11. Each digit appears once, and multiplication is evaluated before addition.",
    steps: ["Read the fixed operators before choosing digits. Multiplication happens before addition or subtraction.", "Work backwards from the target: if the final digit is 2, the product must be 17 − 2 = 15.", "Use 3 × 5 for the product, then check the full expression and confirm no digit is repeated."],
    mistakes: ["Evaluating strictly from left to right when multiplication appears after addition.", "Repeating a digit or changing a fixed operator to reach the target."],
  },
  "grid-challenge": {
    title: "Remember the order as well as the positions",
    prompt: "After an intervening symmetry task, which sequence reproduces the three positions in the order shown?",
    context: [{ label: "Example position sequence", value: "Top left → centre → bottom right" }, { label: "What to recall", value: "Both location and order" }],
    options: ["Centre → top left → bottom right", "Bottom right → centre → top left", "Top left → centre → bottom right"],
    correctIndex: 2,
    explanation: "Recall top left, then centre, then bottom right. The same three locations in a different order are not the same sequence. This example keeps the sequence visible to teach the rule; a timed round requires you to remember it.",
    steps: ["Give each new location a short mental label, such as top left or centre.", "Keep the labels in sequence while completing the intervening symmetry task.", "Recall the positions in their original order. Treat the symmetry judgment as its own task rather than another location to remember."],
    mistakes: ["Remembering a set of dots but forgetting their presentation order.", "Ignoring the intervening task while trying to memorize the sequence."],
  },
  "motion-challenge": {
    title: "Clear the route before moving the ball",
    prompt: "A movable block occupies the only square between the ball and the exit. The square directly above that block is empty. Which first move clears the route?",
    context: [{ label: "Route", value: "Ball → movable block → exit" }, { label: "Space above the block", value: "Empty and inside the board" }],
    options: ["Move the ball into the occupied square", "Move the blocking piece up into the empty square", "Move the exit outside the board"],
    correctIndex: 1,
    explanation: "Move the blocking piece up to free the route. A piece cannot move into an occupied square or outside the board, and the exit is fixed. This simplified example teaches route planning; full puzzles contain more pieces.",
    steps: ["Trace a route from the ball to the fixed exit and identify the first occupied square.", "Find legal empty space for the piece blocking that square. Check the full footprint of the piece before moving it.", "Clear the route, then move the ball toward the exit. In a larger puzzle, plan the next moves so a relocated piece does not create another blockage."],
    mistakes: ["Moving a block without checking whether it obstructs the next part of the route.", "Trying to move through another piece or beyond the board boundary."],
  },
};

export function getPracticeGuide(slug: string): PracticeGuide | undefined {
  return guides[slug];
}
