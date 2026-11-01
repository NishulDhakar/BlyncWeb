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
      {/* <video
        autoPlay
        loop
        muted
        playsInline
        preload="none"
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none gpu-accelerated"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260330_145725_08886141-ed95-4a8e-8d6d-b75eaadce638.mp4"
      /> */}
         <div className="relative h-full flex flex-col items-center justify-center">
            {children}
         </div>
      </main>
   );
}