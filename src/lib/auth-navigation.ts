/** Restrict post-login navigation to local pages and avoid auth redirect loops. */
export function getSafeReturnPath(value: string | null | undefined, fallback = "/dashboard"): string {
  if (!value || !value.startsWith("/") || value.startsWith("//") || /[\\\u0000-\u0020]/.test(value)) return fallback;
  try {
    const url = new URL(value, "https://blync.invalid");
    const decodedPath = decodeURIComponent(url.pathname);
    if (url.origin !== "https://blync.invalid" || decodedPath.startsWith("//") || decodedPath.includes("\\") || /[\u0000-\u0020]/.test(decodedPath)) return fallback;
    if (/^\/(login|register|sign-in|api|_next)(\/|$)/i.test(decodedPath)) return fallback;
    if (url.pathname === "/play") return "/games/cognitive";
    if (url.pathname === "/memory-game") return "/games/memory";
    return url.pathname + url.search + url.hash;
  } catch {
    return fallback;
  }
}

export function authPageHref(page: "/login" | "/register", returnTo: string): string {
  return `${page}?redirect=${encodeURIComponent(getSafeReturnPath(returnTo))}`;
}
