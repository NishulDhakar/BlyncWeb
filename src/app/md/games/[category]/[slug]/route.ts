import { gameMarkdown, markdownResponse } from "@/features/markdown/pages";
import { getGame, seoHref } from "@/games/registry";

// Rendered per request: Vercel replaces the Vary header of prerendered routes,
// and without `Vary: Accept` a cache could hand the Markdown to a browser.
export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await params;
  const game = getGame(slug);
  if (!game || game.comingSoon || game.category !== category) return new Response("Not found", { status: 404 });
  return markdownResponse(gameMarkdown(game), seoHref(game));
}
