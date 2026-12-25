import { homeMarkdown, markdownResponse } from "@/features/markdown/pages";

// Rendered per request: Vercel replaces the Vary header of prerendered routes,
// and without `Vary: Accept` a cache could hand the Markdown to a browser.
export const dynamic = "force-dynamic";

export function GET() {
  return markdownResponse(homeMarkdown(), "/");
}
