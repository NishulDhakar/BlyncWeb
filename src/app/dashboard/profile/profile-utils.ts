import type { ScoreEntry } from "@/features/profile/actions";
import type { CompanyEntry } from "@/data/companies";

export function formatMemberSince(date: Date | string | null | undefined): string {
  if (!date) return "Recent Member";
  const d = new Date(date);
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export interface CognitiveSkill {
  name: string;
  category: string;
  score: number;
  level: "Advanced" | "Proficient" | "Developing" | "Not assessed";
  gamesAssociated: string[];
}

export interface CompanyReadinessItem {
  company: CompanyEntry;
  totalGames: number;
  qualifiedGames: number;
  readinessScore: number;
}

export interface ChartSession {
  sessionNumber: number;
  score: number;
  dateStr: string;
}

export function formatGameHistoryChart(
  history: Record<string, ScoreEntry[]>,
  selectedGameId: string
): ChartSession[] {
  let entries: ScoreEntry[] = [];

  if (selectedGameId === "all") {
    entries = Object.values(history).flat();
  } else {
    entries = history[selectedGameId] || [];
  }

  if (entries.length === 0) {
    return [];
  }

  const sorted = [...entries]
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
    .slice(-10);

  return sorted.map((entry, idx) => ({
    sessionNumber: idx + 1,
    score: entry.score,
    dateStr: new Date(entry.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
  }));
}
