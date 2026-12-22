import { Metadata } from "next";
import CompanyFaq from "@/components/seo/CompanyFaq";
import GameGrid from "@/components/games/GameGrid";
import { siteConfig } from "@/config/site";
import { gamesForCompany } from "@/games/registry";
import AccentureGamesClient from "./client";

export const metadata: Metadata = {
  title: "Accenture Games Practice: Bubble & Path Finder",
  description:
    "Practise Accenture-style cognitive games: Bubble Math, Path Finder, Key & Door and Grid Puzzle. Free guides with worked examples, timed rounds with Blync Pro.",
  keywords: [
    "accenture cognitive assessment",
    "accenture game based aptitude test",
    "accenture placement 2026",
    "accenture cognitive games",
    "accenture critical thinking test",
    "accenture abstract reasoning",
    "accenture pathfinder game",
    "accenture online test practice",
  ],
  alternates: {
    canonical: `${siteConfig.url}/accenture-games`,
  },
  openGraph: {
    title: "Accenture Games Practice: Bubble & Path Finder | Blync",
    description:
      "Accenture-style bubble game, Path Finder, Key & Door and memory grid practice. Free guides, timed rounds with Blync Pro.",
    url: `${siteConfig.url}/accenture-games`,
    type: "website",
    images: [
      {
        url: `${siteConfig.url}/og-logo.png`,
        width: 1200,
        height: 630,
        alt: "Accenture Cognitive Assessment Practice — Blync",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Accenture Games Practice: Bubble & Path Finder | Blync",
    description: "Accenture-style bubble game, Path Finder, Key & Door and memory grid practice. Free guides, timed rounds with Blync Pro.",
    images: [`${siteConfig.url}/og-logo.png`],
  },
};

const faq = [
    {
        question: "Which Accenture games can I practise here?",
        answer:
            "Bubble Math, where you pop sums in order. Path Finder, where you rotate blocks to complete a route. Key & Door, where you collect a key and leave through one-way doors. Grid Puzzle, where you remember blinking dots between symmetry questions.",
    },
    {
        question: "How does the Accenture bubble game work?",
        answer:
            "Each bubble holds a small calculation. Work out all the values, then tap the bubbles in ascending or descending order, as the round asks, before the timer runs out.",
    },
    {
        question: "Is the Accenture cognitive assessment an elimination round?",
        answer:
            "It depends on the role and the hiring drive. Check your assessment invitation or ask your placement cell for the rules that apply to you.",
    },
    {
        question: "Can I practise Accenture games for free?",
        answer:
            "The guides and worked examples are free and need no account. The timed games need Blync Pro, from ₹49 per month. Switch Challenge is free to play with an account.",
    },
];

export default function AccentureGamesPage() {
    return (
        <AccentureGamesClient>
            <GameGrid games={gamesForCompany("accenture")} heading="Accenture practice games" />
            <CompanyFaq heading="Accenture games: common questions" entries={faq} />
        </AccentureGamesClient>
    );
}
