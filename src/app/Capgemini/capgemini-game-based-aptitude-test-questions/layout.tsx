import { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
    title: "Capgemini Game Based Aptitude Test Questions 2026",
    description:
        "Question types in the Capgemini game-based aptitude round, with a free guide to each game: Switch, Grid, Digit, Motion, Inductive and Deductive Challenge.",
    keywords: [
        "capgemini game based aptitude test questions",
        "capgemini aptitude test questions",
        "capgemini test questions",
        "aptitude questions for capgemini",
        "capgemini questions",
        "capgemini assessment test questions",
        "capgemini game based aptitude 2026"
    ],
    alternates: {
        canonical: `${siteConfig.url}/Capgemini/capgemini-game-based-aptitude-test-questions`,
    },
    openGraph: {
        title: "Capgemini Game Based Aptitude Test Questions 2026 | Blync",
        description: "Question types in the Capgemini game-based aptitude round, with a free guide to each game: Switch, Grid, Digit, Motion, Inductive and Deductive Challenge.",
        url: `${siteConfig.url}/Capgemini/capgemini-game-based-aptitude-test-questions`,
        type: "website",
        images: [
            {
                url: `${siteConfig.url}/og-logo.png`,
                width: 1200,
                height: 630,
                alt: "Capgemini Game Based Aptitude Test Questions — Blync",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Capgemini Game Based Aptitude Test Questions 2026 | Blync",
        description: "Question types in the Capgemini game-based aptitude round, with a free guide to each game: Switch, Grid, Digit, Motion, Inductive and Deductive Challenge.",
        images: [`${siteConfig.url}/og-logo.png`],
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
