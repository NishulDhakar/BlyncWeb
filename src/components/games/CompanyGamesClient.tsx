import Link from "next/link";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import BackToDashboard from "@/components/common/BackToDashboard";

interface CompanyGamesClientProps {
  /** Server-rendered game grids and FAQ, so guide links are in the HTML. */
  children: ReactNode;
  title: string;
  description: string;
  badgeIcon: LucideIcon;
  badgeText: string;
  footerText: string;
}

/** Company practice page. Game grids and FAQ come from the page as children. */
export default function CompanyGamesClient({ children, title, description, badgeIcon: BadgeIcon, badgeText, footerText }: CompanyGamesClientProps) {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 py-10 sm:px-6">
      <BackToDashboard />
      <header className="mb-10 mt-8 max-w-3xl">
        <p className="flex items-center gap-2 text-sm font-semibold text-primary"><BadgeIcon aria-hidden="true" className="size-4" />{badgeText}</p>
        <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">{description}</p>
        <Button asChild size="lg" className="mt-6 h-12 rounded-xl px-6 text-base font-semibold">
          <Link href="/play/switch-challenge"><Play aria-hidden="true" className="fill-current" />Play a free round</Link>
        </Button>
      </header>

      {children}
      <p className="mt-14 text-sm text-muted-foreground">{footerText}</p>
    </main>
  );
}
