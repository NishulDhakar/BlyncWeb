import RulePage from "@/components/common/RulePage";
import { SwitchChallengeRules } from "@/data/rules";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Switch Challenge Rules: How to Play, With Examples",
  description: "Switch Challenge rules in plain words: what an operator like 3241 means, how two-operator rounds work, a worked example and the mistakes to avoid.",
  keywords: [
    "switch challenge",
    "switch challenge practice",
    "capgemini switch challenge",
    "switch challenge rules",
    "switch test capgemini",
    "cognitive flexibility game",
    "capgemini game based aptitude test",
    "switch challenge online"
  ],
  alternates: {
    canonical: "https://www.gamifiedaptitude.com/rules/switch-challenge",
  },
  openGraph: {
    title: "Switch Challenge Rules: How to Play, With Examples",
    description: "Switch Challenge rules in plain words: what an operator like 3241 means, how two-operator rounds work, a worked example and the mistakes to avoid.",
    url: "https://www.gamifiedaptitude.com/rules/switch-challenge",
    type: "article",
  },
};

export default function Page() {
  return <RulePage data={SwitchChallengeRules} />;
}
