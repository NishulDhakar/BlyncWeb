import type { Metadata } from "next";
import FAQ, { faqData } from "@/components/Landing/FAQ";
import Hero from "@/components/Landing/Hero";
import HowItWorks from "@/components/Landing/Howitwork";
import Testimonial from "@/components/Landing/Testimonial";
import GamesSection from "@/components/Landing/GamesSection";
import PlansTeaser from "@/components/Landing/PlansTeaser";
import CtaBanner from "@/components/Landing/CtaBanner";
import { getPlatformStats } from "@/features/stats/platformStats";
import { siteConfig } from "@/config/site";
import Script from "next/script";

// Generate FAQPage schema for AI search engine citation
const faqPageSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map(faq => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer
    }
  }))
};

export const metadata: Metadata = {
  title: "Capgemini Game-Based Aptitude & Cognitive Ability Games Practice",
  description:
    "Practise Capgemini, Cognizant and Accenture game-based aptitude rounds: Switch, Grid, Digit and Motion challenges. Play Switch Challenge free, timed practice with Blync Pro.",
  keywords: [
    "capgemini cognitive games",
    "capgemini game based aptitude",
    "capgemini cognitive ability games",
    "game based aptitude test",
    "aptitude games",
    "cognitive ability test practice",
    "switch challenge practice",
    "digit challenge practice",
    "grid challenge practice",
    "motion challenge practice",
    "capgemini placement 2026",
    "game based aptitude test practice"
  ],
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    title: "Capgemini Cognitive Games Practice 2026 | Blync",
    description: "Practise all 6 Capgemini games and cognitive assessment drills. Start now.",
    url: siteConfig.url,
    type: "website",
    images: [
      {
        url: `${siteConfig.url}/og-logo.png`,
        width: 1200,
        height: 630,
        alt: "Blync – Capgemini Cognitive Games Practice",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Capgemini Cognitive Games Practice 2026 | Blync",
    description: "Master all 6 Capgemini cognitive games. Comprehensive placement assessment drills for 2026.",
    images: [`${siteConfig.url}/og-logo.png`],
  },
};

export default async function Home() {
  const stats = await getPlatformStats();
  return (
    <>
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
      />
      <div>
        {/* One job per section: show the game, explain the loop, price it,
            answer doubts, ask once more. */}
        <Hero stats={stats} />
        <GamesSection />
        <HowItWorks />
        <PlansTeaser />
        <Testimonial />
        <FAQ />
        <CtaBanner />
      </div>
    </>
  );
}
