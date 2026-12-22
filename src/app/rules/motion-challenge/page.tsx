import RulePage from "@/components/common/RulePage";
import { motionChallengeRules } from "@/data/rules";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Motion Challenge Rules: How to Play, With Examples",
  description: "Motion Challenge rules in plain words: how blocks move, how to clear a path for the ball, a worked example and the mistakes to avoid.",
  keywords: [
    "motion challenge",
    "motion challenge practice",
    "capgemini motion challenge",
    "motion challenge rules",
    "motion pattern game",
    "motion challenge capgemini",
    "capgemini game based aptitude test",
    "motion challenge online"
  ],
  alternates: {
    canonical: "https://www.gamifiedaptitude.com/rules/motion-challenge",
  },
  openGraph: {
    title: "Motion Challenge Rules: How to Play, With Examples",
    description: "Motion Challenge rules in plain words: how blocks move, how to clear a path for the ball, a worked example and the mistakes to avoid.",
    url: "https://www.gamifiedaptitude.com/rules/motion-challenge",
    type: "article",
  },
};

export default function Page() {
  return <RulePage data={motionChallengeRules} />;
}
