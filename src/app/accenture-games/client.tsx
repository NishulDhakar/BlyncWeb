"use client";

import CompanyGamesClient from "@/components/games/CompanyGamesClient";
import type { ReactNode } from "react";
import { Zap } from "lucide-react";

const AccentureGamesClient = ({ children }: { children: ReactNode }) => (
  <CompanyGamesClient
    title="Accenture Cognitive Games Practice"
    description="Practise Accenture-style games: solve bubbles in order, build a route, find the key and remember the grid. Read a free guide for each game, then play timed rounds."
    badgeIcon={Zap}
    badgeText="Accenture 2026 Prep"
    footerText="Updated for Accenture 2026 Placement Season"
  >
    {children}
  </CompanyGamesClient>
);

export default AccentureGamesClient;
