import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import CapgeminiClient from "./CapgeminiClient";

export const metadata: Metadata = {
  title: "Capgemini Game Based Aptitude Test 2026: Guide",
  description:
    "How the Capgemini game-based aptitude round works, with free guides to all 6 games: Switch, Grid, Digit, Motion, Inductive and Deductive. Timed play with Blync Pro.",
  keywords: [
    "capgemini game based aptitude test",
    "capgemini game based aptitude",
    "capgemini cognitive ability games",
    "capgemini games",
    "capgemini gaming round",
    "game based aptitude test capgemini",
    "capgemini game based aptitude test 2026",
    "capgemini cognitive games practice"
  ],
  alternates: {
    canonical: `${siteConfig.url}/Capgemini`,
  },
  openGraph: {
    title: "Capgemini Game Based Aptitude Test 2026 — Practice & Prep | Blync Pro",
    description:
      "Practice all 6 Capgemini cognitive games. Complete guide with tips, strategies & unlimited attempts with Blync Pro.",
    url: `${siteConfig.url}/Capgemini`,
    type: "website",
    images: [
      {
        url: `${siteConfig.url}/og-logo.png`,
        width: 1200,
        height: 630,
        alt: "Capgemini Game Based Aptitude Test Practice — Blync",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Capgemini Game Based Aptitude Test 2026 — Practice & Prep | Blync Pro",
    description: "Practice all 6 Capgemini cognitive games with Blync Pro.",
    images: [`${siteConfig.url}/og-logo.png`],
  },
};

export default function CapgeminiPage() {
  return <CapgeminiClient />;
}
