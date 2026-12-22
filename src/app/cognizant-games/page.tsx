import { Metadata } from "next";
import CompanyFaq from "@/components/seo/CompanyFaq";
import GameGrid from "@/components/games/GameGrid";
import { siteConfig } from "@/config/site";
import { gamesForCompany } from "@/games/registry";
import CognizantGamesClient from "./client";

export const metadata: Metadata = {
    title: "Cognizant Games: GenC Gaming Round Practice",
    description:
        "Practise for the Cognizant (CTS) GenC gaming round: Switch, Grid, Digit, Motion and reasoning games plus communication rounds. Free guides, timed play with Blync Pro.",
    keywords: [
        "cognizant game based aptitude test",
        "cognizant genc elevate game round",
        "cognizant puzzle round",
        "cognizant cognitive ability test",
        "cognizant placement 2026",
        "cognizant aptitude games",
        "game based aptitude test cognizant",
        "cognizant genc game round practice",
        "cognizant deductive logic game",
        "cognizant grid challenge"
    ],
    alternates: {
        canonical: `${siteConfig.url}/cognizant-games`,
    },
    openGraph: {
        title: "Cognizant Games: GenC Gaming Round Practice | Blync",
        description: "Cognizant GenC game round practice: free guides for each game and communication round, timed play with Blync Pro.",
        url: `${siteConfig.url}/cognizant-games`,
        type: "website",
        images: [
            {
                url: `${siteConfig.url}/og-logo.png`,
                width: 1200,
                height: 630,
                alt: "Cognizant GenC Game Based Aptitude Practice — Blync",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Cognizant Games: GenC Gaming Round Practice | Blync",
        description: "Cognizant GenC game round practice: free guides for each game and communication round, timed play with Blync Pro.",
        images: [`${siteConfig.url}/og-logo.png`],
    },
};

const faq = [
    {
        question: "Which games can I practise for the Cognizant GenC round?",
        answer:
            "Six reasoning and memory games (Switch, Digit, Grid, Motion, Deductive and Inductive Challenge), harder and shape-based versions of two of them, and five communication rounds. Each one has a guide page linked above.",
    },
    {
        question: "Is the Cognizant gaming round an elimination round?",
        answer:
            "It depends on the role and the hiring drive. Check your assessment invitation or ask your placement cell for the rules that apply to you.",
    },
    {
        question: "Can I practise Cognizant games for free?",
        answer:
            "The guides are free to read, and most game guides include a worked example you can try without an account. Switch Challenge is free to play with an account. The other timed games need Blync Pro, from ₹49 per month.",
    },
    {
        question: "Are these the exact games used by Cognizant?",
        answer:
            "No. Blync is an independent practice site. The games train the same kinds of skills, but the real assessment may use different games, rules and timing.",
    },
];

const cognizantGames = gamesForCompany("cognizant");
const puzzleGames = cognizantGames.filter((game) => game.category !== "communication");
const speakingRounds = cognizantGames.filter((game) => game.category === "communication");

export default function CognizantGamesPage() {
    return (
        <CognizantGamesClient>
            <GameGrid games={puzzleGames} heading="Cognizant practice games" />
            <GameGrid games={speakingRounds} heading="Cognizant communication rounds" />
            <CompanyFaq heading="Cognizant games: common questions" entries={faq} />
        </CognizantGamesClient>
    );
}
