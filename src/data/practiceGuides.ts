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
  "motion-challenge-advanced": {
    title: "Work around the pieces that cannot move",
    prompt: "A horizontal block sits across the ball's path. A fixed rock touches its left end, and the squares to its right are empty. What should you do first?",
    context: [{ label: "Blocking piece", value: "Moves left or right only" }, { label: "Around it", value: "Rock on the left, empty squares on the right" }],
    options: ["Push the block left, past the rock", "Slide the block right, off the ball's path", "Slide the block up, out of the way"],
    correctIndex: 1,
    explanation: "Slide the block right. A horizontal block cannot move up or down, and rocks never move, so left is closed. Right is the only move that can open the path.",
    steps: ["Mark the rocks first. They never move, so they decide which routes are possible.", "For each block on the ball's path, check its direction and the free squares at both ends.", "Work backwards from the exit. Find the last block to clear, then what has to move before it."],
    mistakes: ["Planning a route through a rock.", "Sliding a block into the space another block needs next."],
  },
  "shape-switch-challenge": {
    title: "Number the shapes before you look at the options",
    prompt: "Which operator turns the input row into the output row?",
    context: [{ label: "Input", value: "✚ ● ▲ ■" }, { label: "Output", value: "● ■ ✚ ▲" }],
    options: ["3 1 4 2", "2 4 1 3", "2 1 4 3"],
    correctIndex: 1,
    explanation: "Number the input: ✚ is 1, ● is 2, ▲ is 3 and ■ is 4. The output reads ● ■ ✚ ▲, so the operator is 2 4 1 3. The option 3 1 4 2 says where each input shape goes, which is the reverse of what is asked.",
    steps: ["Number the input shapes 1 to 4 from left to right.", "Read the output from left to right and write down each shape's number.", "Check the first digit against the options. It often removes one or more of them at once."],
    mistakes: ["Reading the operator backwards, as where each shape goes instead of where it came from.", "Comparing colours and shapes one by one instead of numbering them once."],
  },
  "deductive-challenge": {
    title: "Check one row and one column",
    prompt: "Which symbol replaces the question mark so that nothing repeats in any row or column?",
    context: [{ label: "Rows 1 and 2", value: "▲ ● ■ / ● ■ ▲" }, { label: "Row 3", value: "■ ? ●" }],
    options: ["●", "■", "▲"],
    correctIndex: 2,
    explanation: "Row 3 already has ■ and ●, so only ▲ is left. The middle column has ● and ■ above the gap, which also leaves ▲.",
    steps: ["Look only at the row and the column that contain the question mark.", "Cross out every symbol you see in either of them.", "If one symbol is left, that is the answer. You do not need to solve the rest of the grid."],
    mistakes: ["Checking the row and forgetting the column.", "Trying to complete the whole grid when one row and one column are enough."],
  },
  "inductive-challenge": {
    title: "Count first, then compare",
    prompt: "Three of these figures follow the same rule. Which one breaks it?",
    context: [{ label: "Figures A and B", value: "A: ■ ■ □ □   B: □ ■ ■ □" }, { label: "Figures C and D", value: "C: ■ □ □ ■   D: ■ ■ ■ □" }],
    options: ["Figure A", "Figure B", "Figure C", "Figure D"],
    correctIndex: 3,
    explanation: "Figures A, B and C each have two filled squares, in different places. Figure D has three. The rule is the number of filled squares, not their position.",
    steps: ["Count something simple first: lines, shapes or filled cells.", "If every count matches, compare details such as which line is broken or which shape is filled.", "Test your rule on every figure. A correct rule fits all of them except one."],
    mistakes: ["Choosing the figure that looks different before you have a rule.", "Treating position as the rule when only the count matters."],
  },
  "bubble-math": {
    title: "Solve every bubble before the first tap",
    prompt: "Pop these bubbles in ascending order. Which order is correct?",
    context: [{ label: "Bubbles", value: "18 − 7, 3 × 6, 45 ÷ 5" }, { label: "Order", value: "Ascending, smallest first" }],
    options: ["3 × 6, 18 − 7, 45 ÷ 5", "18 − 7, 45 ÷ 5, 3 × 6", "45 ÷ 5, 18 − 7, 3 × 6"],
    correctIndex: 2,
    explanation: "45 ÷ 5 is 9, 18 − 7 is 11 and 3 × 6 is 18. From smallest to largest that is 45 ÷ 5, then 18 − 7, then 3 × 6. The first option is the same list in descending order.",
    steps: ["Read the order first. It can change between ascending and descending every round.", "Work out every value before you tap. One wrong tap ends the round.", "On later levels, estimate first. Often only two bubbles are close enough to need exact working."],
    mistakes: ["Popping in ascending order when the round asks for descending.", "Missing a minus sign. With negative values, −8 comes before −3 in ascending order."],
  },
  "path-finder": {
    title: "Know what each control does",
    prompt: "The rocket enters on the left and must leave on the right along one row. All three arrows in that row point down. Each press turns every arrow a quarter turn clockwise. How many presses make them point right?",
    context: [{ label: "Arrows now", value: "↓ ↓ ↓" }, { label: "Arrows needed", value: "→ → →" }],
    options: ["One", "Two", "Three"],
    correctIndex: 2,
    explanation: "A quarter turn clockwise takes down to left, then left to up, then up to right. That is three presses. Rotating the whole block would also move the arrows out of the row.",
    steps: ["Start at the entry and follow the arrows until the route breaks.", "Decide whether the arrows are in the right squares. If they are, turn the arrows. If not, rotate the block first.", "Fix the blocks in the order the rocket reaches them, then trace the full route once before you validate."],
    mistakes: ["Rotating a block when only the arrow directions are wrong.", "Validating before tracing the last block. A broken route costs points."],
  },
  "key-and-door": {
    title: "Check that you can leave the key",
    prompt: "The open doors are one-way: Start to A, A to Key, Key to B, B to Exit, and Start to B. Which route finishes the level?",
    context: [{ label: "Goal", value: "Collect the key, then reach the exit" }, { label: "Doors", value: "One-way only" }],
    options: ["Start → B → Exit", "Start → A → Key → B → Exit", "Start → A → Key → A → B → Exit"],
    correctIndex: 1,
    explanation: "Start → A → Key → B → Exit collects the key and uses only open doors. The first route reaches the exit without the key. The third tries to go back from Key to A, which is locked in that direction.",
    steps: ["Find the key first, then look for a way out of that square.", "Remember that a door you came through may be locked in the other direction.", "If you hit a locked door, note it. The level restarts, but the doors stay the same."],
    mistakes: ["Taking the shortest route to the exit and skipping the key.", "Assuming you can go back the way you came."],
  },
  "grid-puzzle": {
    title: "Turn positions into a short path",
    prompt: "Three dots blink one after another, with a symmetry question between them. Which recall order is correct?",
    context: [{ label: "Dots shown", value: "Row 1 column 2, row 3 column 6, row 4 column 1" }, { label: "What to recall", value: "The same dots in the same order" }],
    options: ["Row 4 column 1, row 3 column 6, row 1 column 2", "Row 1 column 2, row 3 column 6, row 4 column 1", "Row 1 column 2, row 4 column 1, row 3 column 6"],
    correctIndex: 1,
    explanation: "The dots must be tapped in the order they appeared: row 1 column 2, row 3 column 6, then row 4 column 1. The other options use the right dots in the wrong order.",
    steps: ["Link each new dot to the one before it, as if you were drawing a line between them.", "Answer the symmetry question, then retrace the line once in your head.", "At recall, start from the first dot and follow the line."],
    mistakes: ["Remembering the dots but not their order.", "Spending so long on the symmetry question that the earlier dots fade."],
  },
};

export function getPracticeGuide(slug: string): PracticeGuide | undefined {
  return guides[slug];
}
