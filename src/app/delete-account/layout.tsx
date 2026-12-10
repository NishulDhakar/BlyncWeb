import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import PublicShell from "@/components/common/PublicShell";

export const metadata: Metadata = {
  title: "Delete your account",
  description:
    "How to delete your Blync account and the data linked to it, from the Android app or the website.",
  alternates: { canonical: `${siteConfig.url}/delete-account` },
  robots: { index: false, follow: true },
};

export default function DeleteAccountLayout({ children }: { children: React.ReactNode }) {
  return <PublicShell>{children}</PublicShell>;
}
