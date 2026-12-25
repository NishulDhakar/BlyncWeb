import { getSafeReturnPath } from "@/lib/auth-navigation"
import type { Metadata } from "next"

import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

export const metadata: Metadata = {
  robots: { index: false, follow: true },
}

export default async function AuthLayout({
   children,
}: Readonly<{
   children: React.ReactNode;
}>) {
   const requestHeaders = await headers();
   const session = await auth.api.getSession({ headers: requestHeaders }).catch(() => null);
   if (session) {
      const requestedUrl = new URL(requestHeaders.get("x-blync-request-path") || "/login", "https://blync.invalid");
      redirect(getSafeReturnPath(requestedUrl.searchParams.get("redirect")));
   }
   return (
      <main className="relative h-screen">
         <div className="relative h-full flex flex-col items-center justify-center">
            {children}
         </div>
      </main>
   );
}