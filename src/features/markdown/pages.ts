import { siteConfig } from "@/config/site";
import { faqData, freePlanFeatures, landingIntro, landingSteps, proPlanFeatures } from "@/data/landing";
import { getPracticeGuide } from "@/data/practiceGuides";
import { liveGames, playHref, relatedGames, seoHref } from "@/games/registry";
import type { GameDefinition } from "@/games/types";

/**
 * Markdown versions of public pages, for clients that send
 * `Accept: text/markdown` (see `rewrites` in next.config.ts), plus /llms.txt.
 * Everything is built from the data the HTML pages render, so a copy change
 * reaches both.
 */

const url = (path: string) => `${siteConfig.url}${path}`;
const link = (label: string, path: string, note?: string) =>
  `- [${label}](${url(path)})${note ? `: ${note}` : ""}`;
const bullets = (items: readonly string[]) => items.map((item) => `- ${item}`).join("\n");
const numbered = (items: readonly string[]) => items.map((item, i) => `${i + 1}. ${item}`).join("\n");
const document = (blocks: (string | false | undefined)[]) => blocks.filter(Boolean).join("\n\n") + "\n";

const gameLinks = () => liveGames().map((game) => link(game.name, seoHref(game), game.tagline)).join("\n");

export function homeMarkdown(): string {
  return document([
    "# Blync: practise the Capgemini, Cognizant and Accenture game rounds",
    landingIntro,
    "## Games",
    gameLinks(),
    "## How it works",
    numbered(landingSteps.map((step) => `**${step.title}.** ${step.desc}`)),
    "## Pricing",
    "### Free: ₹0",
    bullets(freePlanFeatures),
    "### Pro: ₹49/month, or ₹199 for 6 months",
    bullets(proPlanFeatures),
    `[See Pro plans](${url("/pricing")})`,
    "## Common questions",
    ...faqData.flatMap((faq) => [`### ${faq.question}`, faq.answer]),
  ]);
}

export function gameMarkdown(game: GameDefinition): string {
  const guide = getPracticeGuide(game.slug);
  const related = relatedGames(game.slug);

  return document([
    `# ${game.seo.headline}`,
    game.seo.description,
    bullets([
      `Session length: ${game.duration}`,
      `Difficulty: ${game.difficulty}`,
      `Skills: ${game.skills.join(", ")}`,
      game.pro
        ? "Access: guides and examples are free, timed play requires Blync Pro"
        : "Access: free to play with an account",
    ]),
    `[Practise ${game.name}](${url(playHref(game))})`,
    game.hasRulesPage && `[Read the rules](${url(`/rules/${game.slug}`)})`,
    `## What is ${game.name}?`,
    `${game.name} is a short browser game. ${game.tagline} Blync is an independent preparation platform; actual assessment formats and timing may differ.`,
    ...(guide
      ? [
          "## Worked example",
          guide.prompt,
          bullets(guide.context.map((item) => `${item.label}: ${item.value}`)),
          "Options:",
          numbered(guide.options),
          `Answer: ${guide.options[guide.correctIndex]}`,
          guide.explanation,
          "### How to approach the next question",
          numbered(guide.steps),
          "### Common mistakes to avoid",
          bullets(guide.mistakes),
        ]
      : []),
    ...(game.seo.faq?.length
      ? ["## Frequently asked questions", ...game.seo.faq.flatMap((faq) => [`### ${faq.question}`, faq.answer])]
      : []),
    related.length > 0 && "## Related games",
    related.map((item) => link(item.name, seoHref(item), item.tagline)).join("\n"),
  ]);
}

export function llmsTxt(): string {
  return document([
    `# ${siteConfig.shortName}`,
    `> ${landingIntro}`,
    "Blync is an independent preparation platform; actual assessment formats and timing may differ.",
    "## Company guides",
    [
      link("Capgemini", "/Capgemini", "How the Capgemini game-based aptitude round works, with a guide to each game"),
      link("Cognizant", "/cognizant-games", "Games and communication rounds for the Cognizant GenC gaming round"),
      link("Accenture", "/accenture-games", "Accenture-style games: Bubble Math, Path Finder, Key & Door and Grid Puzzle"),
    ].join("\n"),
    "## Games",
    gameLinks(),
    "## Rules",
    [
      link("All rules", "/rules", "Index of the rules guides"),
      ...liveGames()
        .filter((game) => game.hasRulesPage)
        .map((game) => link(`${game.name} rules`, `/rules/${game.slug}`)),
    ].join("\n"),
    "## About Blync",
    [
      link("Pricing", "/pricing", "Free plan, and Blync Pro at ₹49/month or ₹199 for 6 months"),
      link("How it works", "/how-it-works", "Pick a round, play it timed, read the score breakdown"),
      link("About", "/about", "Who builds Blync"),
      link("Contact", "/contact", "Support and feedback"),
    ].join("\n"),
    "## Optional",
    [
      link("Blog", "/blog", "Articles on cognitive games and placement preparation"),
      link("Leaderboard", "/leaderboard", "Top scores for each game"),
    ].join("\n"),
  ]);
}

/** `Link` names the HTML page as the original, so the copy is not indexed separately. */
export function markdownResponse(body: string, path: string): Response {
  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      Link: `<${url(path)}>; rel="canonical"`,
    },
  });
}
