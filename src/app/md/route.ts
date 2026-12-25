import { homeMarkdown, markdownResponse } from "@/features/markdown/pages";

export const dynamic = "force-static";

export function GET() {
  return markdownResponse(homeMarkdown(), "/");
}
