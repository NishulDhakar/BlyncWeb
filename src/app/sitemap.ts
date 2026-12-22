import type { MetadataRoute } from "next";
import { siteConfig, ruleSlugs } from "@/config/site";
import { activeCategories, liveGames, seoHref } from "@/games/registry";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  // Omit lastModified until content has a trustworthy publication/update date.

  // ── Core pages ─────────────────────────────────────────────────────────────
  const corePages: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/leaderboard`, changeFrequency: "daily", priority: 0.85 },
    { url: `${baseUrl}/blog`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/Capgemini`, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/Capgemini/capgemini-game-based-aptitude-test-questions`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/cognizant-games`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/accenture-games`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/iq-tests`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/how-it-works`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/rules`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/docs`, changeFrequency: "monthly", priority: 0.65 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/contact`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/feedback`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/pricing`, changeFrequency: "monthly", priority: 0.7 },
  ];

  // ── /games/* — SEO money pages (fully indexed) ────────────────────────────
  // Both the hub list and the per-game list come from src/games/registry.ts, so
  // a new game is in the sitemap the moment it is registered. Before this, the
  // category list was hardcoded and new categories were never submitted.
  const gamesHubPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/games`, changeFrequency: "weekly", priority: 0.95 },
    ...activeCategories().map((category) => ({
      url: `${baseUrl}/games/${category}`,

      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
  ];

  const gameDetailPages: MetadataRoute.Sitemap = liveGames().map((game) => ({
    url: `${baseUrl}${seoHref(game)}`,

    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  // ── Rules / guides (static content — good for long-tail SEO) ─────────────
  const rulePages: MetadataRoute.Sitemap = ruleSlugs.map((slug) => ({
    url: `${baseUrl}/rules/${slug}`,

    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  // ── Blog posts ────────────────────────────────────────────────────────────
  const blogPosts: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/blog/complete-guide-capgemini-cognitive-games`,

      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/master-pattern-recognition`,

      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/cognitive-games-problem-solving`,

      changeFrequency: "monthly",
      priority: 0.75,
    },
  ];

  // NOTE: /privacy-policy, /terms-of-service, /games/quiz and /games/brain are
  // noindex, so they are left out as well.
  // NOTE: /play/* is intentionally excluded — those pages are noindex
  // NOTE: /capgemini-games and /memorygames are excluded — they 301 to /games/*

  return [...corePages, ...gamesHubPages, ...gameDetailPages, ...rulePages, ...blogPosts];
}
