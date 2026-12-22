import { gamesForCompany } from "./registry";
import type { CompanySlug, GameDefinition } from "./types";

interface CompanyGroupInfo {
  slug: CompanySlug;
  label: string;
  /** Public practice page for the company. */
  href?: string;
  description: string;
}

/** The order companies appear in wherever games are listed. */
export const COMPANY_GROUPS: readonly CompanyGroupInfo[] = [
  {
    slug: "capgemini",
    label: "Capgemini",
    href: "/Capgemini",
    description: "Short puzzle games for logic, memory, planning and mental maths.",
  },
  {
    slug: "cognizant",
    label: "Cognizant",
    href: "/cognizant-games",
    description: "Speaking, listening and grammar rounds, which Capgemini practice also uses. The Capgemini puzzle games count for Cognizant too.",
  },
  {
    slug: "accenture",
    label: "Accenture",
    href: "/accenture-games",
    description: "Bubble sums, route planning, keys and doors, and a memory grid.",
  },
  {
    slug: "general",
    label: "Extra practice",
    description: "Skill training that is not tied to one company.",
  },
];

/** Splits a list of games by company. Each game appears once, and empty companies are left out. */
export function groupByCompany<T extends GameDefinition>(games: readonly T[]) {
  return COMPANY_GROUPS
    .map((company) => ({ ...company, games: games.filter((game) => game.company === company.slug) }))
    .filter((group) => group.games.length > 0);
}

const COMPANY_GAME_SLUGS = new Map(
  COMPANY_GROUPS.map(({ slug }) => [slug, new Set(gamesForCompany(slug).map((game) => game.slug))]),
);

/** True when the game belongs to a company's full practice set, including games it shares with another company. */
export function isInCompanySet(game: GameDefinition, company: CompanySlug): boolean {
  return COMPANY_GAME_SLUGS.get(company)?.has(game.slug) ?? false;
}

/** Names of every company whose practice set includes the game, for search. */
export function companyNamesFor(game: GameDefinition): string[] {
  return COMPANY_GROUPS.filter(({ slug }) => isInCompanySet(game, slug)).map(({ label }) => label);
}
