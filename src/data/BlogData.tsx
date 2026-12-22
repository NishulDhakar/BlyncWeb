export interface GameData {
  id: number;
  name: string;
  typeOfQuestions: string;
  duration: string;
  description: string;
  howToPlay: string[];
  playLink: string;
}

export const gamesData: GameData[] = [
      {
    id: 5,
    name: "Switch Challenge",
    typeOfQuestions:
      "Find the operator that rearranged the input row into the output row.",
    duration: "6 mins",
    description:
      "A row of symbols goes through a switch code and comes out in a new order. Work out which code, such as 3241, produced the output.",
    howToPlay: [
      "Compare the input row with the output row.",
      "Each number in the operator says which input symbol to take, in order.",
      "Tap the operator that matches. Later rounds chain two operators.",
    ],
    playLink: "/play/switch-challenge",
  },
  {
    id: 1,
    name: "Deductive Challenge",
    typeOfQuestions:
      "Find a missing symbol in a 3x3, 4x4, or 5x5 grid based on geometrical Sudoku.",
    duration: "6 mins",
    description:
      "At the beginning of the game, a matrix like 3×3, 4×4, 5×5 etc is displayed with different symbols. You need to complete the grid so that no row or column has repeating symbols.",
    howToPlay: [
      "Time duration is 4 minutes.",
      "Neither a row nor a column should have similar symbols.",
      "One mark is added for each correct attempt and one mark is subtracted for each wrong attempt.",
    ],
    playLink: "/play/deductive-challenge",
  },
  {
    id: 2,
    name: "Inductive Challenge",
    typeOfQuestions:
      "Visual reasoning where you find the figure that breaks the rule.",
    duration: "6 mins",
    description:
      "You are shown a set of figures. All but one follow the same rule. Find the rule and pick the figure that breaks it.",
    howToPlay: [
      "Compare the figures and look for what most of them share.",
      "Check counts first, then details such as fill or broken lines.",
      "Select the figure that does not follow the rule.",
      "The faster and more accurate you are, the better your score.",
    ],
    playLink: "/play/inductive-challenge",
  },
  {
    id: 3,
    name: "Grid Challenge",
    typeOfQuestions:
      "Tests multitasking ability — compare grids and remember positions of coordinates.",
    duration: "6 mins",
    description:
      "Remember where dots blink on a grid while you answer symmetry questions, then tap the dots in the order they appeared.",
    howToPlay: [
      "Watch each dot blink and remember its position.",
      "Between dots, decide quickly whether the figure is symmetrical.",
      "At the end, tap the remembered dots in the order they appeared.",
    ],
    playLink: "/play/grid-challenge",
  },
  {
    id: 4,
    name: "Motion Challenge",
    typeOfQuestions:
      "Plan paths in mazes and track object movements to test short-term memory and planning.",
    duration: "6 mins",
    description:
      "Your planning and spatial memory are tested. Objects or paths move on the screen, and you must recall or find the shortest path.",
    howToPlay: [
      "Objects will move around the screen for a few seconds.",
      "After they stop, recall the position of a specific object.",
      "For path puzzles, find the path in the maze using the fewest steps.",
      "Answer accurately and quickly to earn a higher score.",
    ],
    playLink: "/play/motion-challenge",
  },
  {
    id: 6,
    name: "Digit Challenge",
    typeOfQuestions:
      "Solve mathematical operations using given digits only once.",
    duration: "6 mins",
    description:
      "A mathematical operation is given, and you must solve it using limited available digits, each used only once.",
    howToPlay: [
      "Use the available digits strategically.",
      "Each digit can be used only once.",
      "Perform the calculation to arrive at the correct answer.",
    ],
    playLink: "/play/digit-challenge",
  },
];
