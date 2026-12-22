import { headers } from "next/headers";
import { authPageHref, getSafeReturnPath } from "@/lib/auth-navigation";
import type { Metadata } from "next";
import { getCachedSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { UserProvider } from "@/context/UserContext";
import Header from "@/components/common/Header";
import { getUserIsPro } from "@/lib/subscription";
import GamePaywall from "@/components/games/GamePaywall";
import { FREE_TRIAL_GAME_SLUGS } from "@/games/freeTrial";

/** The last path segment is the game slug on every /play route. */
function gameSlugFromPath(path: string | null): string | undefined {
  return path?.split("?")[0].split("/").filter(Boolean).pop();
}

function isFreeTrialPath(path: string | null): boolean {
  if (!path) return false;
  const pathname = path.split("?")[0].replace(/\/+$/, "");
  return FREE_TRIAL_GAME_SLUGS.some((slug) => pathname === `/play/${slug}`);
}

// Gameplay pages are not SEO targets — the /games/* pages are.
// noindex prevents Google from indexing auth-gated gameplay URLs.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let user: any = null;
  let isPro = false;
  const requestHeaders = await headers();
  const isFreeTrial = isFreeTrialPath(requestHeaders.get("x-blync-request-path"));
  const returnTo = getSafeReturnPath(requestHeaders.get("x-blync-request-path"), "/games/cognitive");

  try {
    const session = await getCachedSession();

    if (!session) {
      return redirect(authPageHref("/register", returnTo));
    }

    const sessionUser = session.user;
    isPro = await getUserIsPro(sessionUser.id);
    user = { ...sessionUser, isPro };
  } catch (error) {
    if (
      error instanceof Error &&
      ((error as any).digest === "DYNAMIC_SERVER_USAGE" ||
        (error as any).digest?.startsWith("NEXT_REDIRECT") ||
        error.message?.includes("Dynamic server usage"))
    ) {
      throw error;
    }
    // DB unreachable — redirect to register as safe fallback
    return redirect(authPageHref("/register", returnTo));
  }

  return (
    <UserProvider user={user}>
      <Header />

      <main className="relative z-10 min-h-dvh flex-1 bg-muted/20 px-3 sm:px-6">
        {!isPro && !isFreeTrial ? <GamePaywall gameSlug={gameSlugFromPath(requestHeaders.get("x-blync-request-path"))} className="pt-24 sm:pt-28" /> : children}
      </main>
    </UserProvider>
  );
}
