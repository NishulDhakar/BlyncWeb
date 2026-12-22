import RulePage from "@/components/common/RulePage";
import { DigitChallengeRules } from "@/data/rules";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Digit Challenge Rules: How to Play, With Examples",
  description: "Digit Challenge rules in plain words: how to fill the blanks, why each digit is used once, a worked example and the mistakes to avoid.",
  keywords: [
    "digit challenge",
    "digit challenge practice",
    "capgemini digit challenge",
    "number sequence game",
    "capgemini game based aptitude test",
    "digit memory test",
    "digit challenge rules",
    "capgemini digit challenge online"
  ],
  alternates: {
    canonical: "https://www.gamifiedaptitude.com/rules/digit-challenge",
  },
  openGraph: {
    title: "Digit Challenge Rules: How to Play, With Examples",
    description: "Digit Challenge rules in plain words: how to fill the blanks, why each digit is used once, a worked example and the mistakes to avoid.",
    url: "https://www.gamifiedaptitude.com/rules/digit-challenge",
    type: "article",
  },
};

export default function Page() {
  return <RulePage data={DigitChallengeRules} />;
}
