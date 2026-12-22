import RulePage from "@/components/common/RulePage";
import { deductiveChallengeRules } from "@/data/rules";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Deductive Challenge Rules: How to Play, With Examples",
  description: "Deductive Challenge rules in plain words: the no-repeat rule for rows and columns, a worked example and the mistakes to avoid.",
  keywords: [
    "deductive challenge",
    "deductive challenge practice",
    "capgemini deductive challenge",
    "deductive reasoning game",
    "deductive challenge capgemini",
    "logical reasoning game",
    "capgemini game based aptitude test",
    "deductive challenge rules"
  ],
  alternates: {
    canonical: "https://www.gamifiedaptitude.com/rules/deductive-challenge",
  },
  openGraph: {
    title: "Deductive Challenge Rules: How to Play, With Examples",
    description: "Deductive Challenge rules in plain words: the no-repeat rule for rows and columns, a worked example and the mistakes to avoid.",
    url: "https://www.gamifiedaptitude.com/rules/deductive-challenge",
    type: "article",
  },
};

export default function Page() {
  return <RulePage data={deductiveChallengeRules} />;
}
