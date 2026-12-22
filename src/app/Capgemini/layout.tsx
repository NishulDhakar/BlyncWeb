import { Metadata } from "next";
import PublicShell from "@/components/common/PublicShell";

export const metadata: Metadata = {
  description:
    "Practice Capgemini game based aptitude test questions online. Prepare for the Capgemini cognitive ability games and gaming round with our mock tests for 2026 placements.",
  keywords: [
    "capgemini game based aptitude test",
    "capgemini game based aptitude questions pdf",
    "capgemini gaming round",
    "capgemini games round",
    "capgemini cognitive ability games",
    "game based aptitude test capgemini",
    "capgemini assessment test pattern",
    "capgemini aptitude questions",
    "capgemini online test papers with answers",
    "capgemini technical assessment questions"
  ],
};

export default function CapgeminiLayout({ children }: { children: React.ReactNode }) {
  return <PublicShell>{children}</PublicShell>;
}
