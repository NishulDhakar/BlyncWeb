import { siteConfig } from "./site";
import { getGame, seoHref } from "@/games/registry";

/** Games linked from every page. Chosen by search demand in Search Console. */
const FOOTER_GAMES = [
    "switch-challenge",
    "motion-challenge",
    "grid-challenge",
    "digit-challenge",
    "inductive-challenge",
    "deductive-challenge",
    "bubble-math",
    "path-finder",
];

/**
 * Navigation configuration for the app header and footer.
 */
export const mainNavItems = [
    { label: "Home", href: "/" },
    { label: "Games", href: "/dashboard/games" },
    { label: "Memory Games", href: "/games/memory" },
    { label: "IQ Tests", href: "/iq-tests" },
    { label: "Blog", href: "/blog" },
    
    { label: "Leaderboard", href: "/leaderboard" },
    { label: "How It Works", href: "/how-it-works" },
] as const;

export const footerNavItems = {
    /**
     * Footer game links point at the indexable /games/<category>/<slug> pages,
     * not at /play/*. The play routes are noindex and auth-gated, so linking to
     * them from every page in the site spent crawl budget on URLs Google is
     * told to ignore, and passed no internal link equity to the pages that
     * actually rank. Derived from the registry so the list never goes stale.
     */
    games: FOOTER_GAMES
        .map((slug) => getGame(slug))
        .filter((game) => game !== undefined && !game.comingSoon)
        .map((game) => ({ label: game!.name, href: seoHref(game!) })),

    /** Company/category hubs. Indexable pages only: /games/quiz and /games/brain are noindex. */
    hubs: [
        { label: "Capgemini Games", href: "/Capgemini" },
        { label: "Cognizant Games", href: "/cognizant-games" },
        { label: "Accenture Games", href: "/accenture-games" },
        { label: "Cognitive Games", href: "/games/cognitive" },
        { label: "Memory Games", href: "/games/memory" },
        { label: "Communication Rounds", href: "/games/communication" },
    ],

    /** The footer shows the first three under Resources and the rest under Company. */
    resources: [
        { label: "Game Guide", href: "/docs" },
        { label: "Rules & Guides", href: "/rules" },
        { label: "Blog", href: "/blog" },
        { label: "About", href: "/about" },
        { label: "How It Works", href: "/how-it-works" },
    ],
    legal: [
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms of Service", href: "/terms-of-service" },
        { label: "Contact", href: "/contact" },
        { label: "Feedback", href: "/feedback" },
    ],
    social: [
        { label: "Twitter", href: siteConfig.links.twitter },
        { label: "GitHub", href: siteConfig.links.github },
    ],
};
