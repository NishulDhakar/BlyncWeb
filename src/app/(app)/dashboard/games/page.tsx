import type { Metadata } from "next";
import { liveGames, playHref } from "@/games/registry";
import GamesDirectoryClient from "./GamesDirectoryClient";

export const metadata: Metadata = {
  title: "Assessment Games | Blync Dashboard",
  robots: { index: false },
};

export default async function DashboardGamesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const { q } = await searchParams;
  const initialSearch = typeof q === "string" ? q.trim().slice(0, 200) : "";
  const allLive = liveGames();

  const games = allLive.map((g) => ({
    ...g,
    href: playHref(g),
  }));

  return <GamesDirectoryClient key={initialSearch} games={games} initialSearch={initialSearch} />;
}
