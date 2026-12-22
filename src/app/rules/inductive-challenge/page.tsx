import RulePage from "@/components/common/RulePage";
import { inductiveChallengeRules } from "@/data/rules";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inductive Challenge Rules: How to Play, With Examples",
  description: "Inductive Challenge rules in plain words: how to find the rule most figures share, a worked example and the mistakes to avoid.",
  keywords: [
    "inductive challenge",
    "inductive challenge practice",
    "capgemini inductive challenge",
    "abstract reasoning game",
    "inductive reasoning game",
    "pattern recognition test",
    "capgemini game based aptitude test",
    "inductive challenge rules"
  ],
  alternates: {
    canonical: "https://www.gamifiedaptitude.com/rules/inductive-challenge",
  },
  openGraph: {
    title: "Inductive Challenge Rules: How to Play, With Examples",
    description: "Inductive Challenge rules in plain words: how to find the rule most figures share, a worked example and the mistakes to avoid.",
    url: "https://www.gamifiedaptitude.com/rules/inductive-challenge",
    type: "article",
  },
};

export default function Page() {
  return <RulePage data={inductiveChallengeRules} />;
}
