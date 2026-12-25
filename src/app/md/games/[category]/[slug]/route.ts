import { gameMarkdown, markdownResponse } from "@/features/markdown/pages";
import { getGame, liveGames, seoHref } from "@/games/registry";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return liveGames().map((game) => ({ category: game.category, slug: game.slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await params;
  const game = getGame(slug);
  if (!game || game.category !== category) return new Response("Not found", { status: 404 });
  return markdownResponse(gameMarkdown(game), seoHref(game));
}
