import RulePage from "@/components/common/RulePage";
import { gridChallengeRules } from "@/data/rules";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Grid Challenge Rules: How to Play, With Examples",
  description: "Grid Challenge rules in plain words: remembering dot positions, answering symmetry questions, a worked example and the mistakes to avoid.",
  keywords: [
    "grid challenge",
    "grid challenge game",
    "grid challenge practice",
    "grid challenge capgemini",
    "capgemini grid challenge online",
    "grid challenge test",
    "capgemini game based aptitude test",
    "spatial reasoning game",
    "grid challenge rules"
  ],
  alternates: {
    canonical: "https://www.gamifiedaptitude.com/rules/grid-challenge",
  },
  openGraph: {
    title: "Grid Challenge Rules: How to Play, With Examples",
    description: "Grid Challenge rules in plain words: remembering dot positions, answering symmetry questions, a worked example and the mistakes to avoid.",
    url: "https://www.gamifiedaptitude.com/rules/grid-challenge",
    type: "article",
  },
};

export default function Page() {
  return <RulePage data={gridChallengeRules} />;
}
