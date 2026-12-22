import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import PublicShell from "@/components/common/PublicShell";

/**
 * Metadata carrier for /about.
 *
 * The page itself is a client component and so cannot export `metadata`.
 * Without this layout the page inherited the root layout's metadata wholesale —
 * the homepage title, the homepage description, and a canonical pointing at
 * "/". That last one told Google this URL was a duplicate of the homepage,
 * which keeps it out of the index entirely.
 */
export const metadata: Metadata = {
  title: "About Blync: Game-Based Aptitude Practice for Placements",
  description:
    "Blync helps students practise the game-based aptitude rounds used in campus hiring by Capgemini, Cognizant and Accenture. See who builds it and how it works.",
  keywords: ["about blync", "cognitive games platform", "aptitude practice platform", "game based aptitude test website"],
  alternates: { canonical: `${siteConfig.url}/about` },
  openGraph: {
    title: "About Blync: Game-Based Aptitude Practice for Placements | Blync",
    description:
      "Blync helps students practise the game-based aptitude rounds used in campus hiring by Capgemini, Cognizant and Accenture. See who builds it and how it works.",
    url: `${siteConfig.url}/about`,
    type: "website",
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "About Blync: Game-Based Aptitude Practice for Placements — Blync",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Blync: Game-Based Aptitude Practice for Placements | Blync",
    description:
      "Blync helps students practise the game-based aptitude rounds used in campus hiring by Capgemini, Cognizant and Accenture. See who builds it and how it works.",
    images: [siteConfig.ogImage],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <PublicShell>{children}</PublicShell>;
}
