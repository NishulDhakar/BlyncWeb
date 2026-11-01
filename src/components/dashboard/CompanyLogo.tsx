import Image from "next/image";
import type { IconType } from "react-icons";
import {
  SiAccenture,
  SiAirbus,
  SiBarclays,
  SiCocacola,
  SiCognizant,
  SiDelta,
  SiGoldmansachs,
  SiHsbc,
  SiJetblue,
  SiMcdonalds,
  SiShell,
  SiSiemens,
  SiTcs,
  SiTesco,
  SiTesla,
  SiUnilever,
  SiVisa,
  SiWipro,
} from "react-icons/si";
import { cn } from "@/lib/utils";
import type { CompanyAccent, CompanyEntry } from "@/data/companies";

/**
 * Square company badge: a real logo asset when one exists in /public,
 * otherwise a bundled brand mark or monogram. Assets stay local so the company
 * directory does not depend on a third-party logo service at render time.
 */

const BRAND_ICONS: Record<string, { icon: IconType; color: string }> = {
  accenture: { icon: SiAccenture, color: "#6d28d9" },
  cognizant: { icon: SiCognizant, color: "#0877bd" },
  "goldman-sachs": { icon: SiGoldmansachs, color: "#4a8bc2" },
  barclays: { icon: SiBarclays, color: "#00a3e0" },
  hsbc: { icon: SiHsbc, color: "#db0011" },
  jetblue: { icon: SiJetblue, color: "#003876" },
  shell: { icon: SiShell, color: "#e1251b" },
  siemens: { icon: SiSiemens, color: "#009999" },
  airbus: { icon: SiAirbus, color: "#00205b" },
  tesco: { icon: SiTesco, color: "#e31837" },
  mcdonalds: { icon: SiMcdonalds, color: "#da291c" },
  tesla: { icon: SiTesla, color: "#e82127" },
  "coca-cola": { icon: SiCocacola, color: "#e61a27" },
  visa: { icon: SiVisa, color: "#1434cb" },
  "delta-air-lines": { icon: SiDelta, color: "#c8102e" },
  unilever: { icon: SiUnilever, color: "#1f36c7" },
  tcs: { icon: SiTcs, color: "#0067b1" },
  wipro: { icon: SiWipro, color: "#341c6a" },
};

const ACCENT_STYLE: Record<CompanyAccent, string> = {
  purple: "bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-500/25",
  sky: "bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/25",
  slate: "bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/25",
  indigo: "bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/25",
  blue: "bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/25",
  emerald: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25",
  amber: "bg-amber-500/10 text-amber-800 dark:text-amber-300 border-amber-500/25",
  rose: "bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/25",
  cyan: "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/25",
  teal: "bg-teal-500/10 text-teal-700 dark:text-teal-300 border-teal-500/25",
  orange: "bg-orange-500/10 text-orange-700 dark:text-orange-300 border-orange-500/25",
  fuchsia: "bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-300 border-fuchsia-500/25",
  lime: "bg-lime-500/10 text-lime-800 dark:text-lime-300 border-lime-500/25",
  violet: "bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/25",
  pink: "bg-pink-500/10 text-pink-700 dark:text-pink-300 border-pink-500/25",
  yellow: "bg-yellow-500/10 text-yellow-800 dark:text-yellow-300 border-yellow-500/25",
  red: "bg-red-500/10 text-red-700 dark:text-red-300 border-red-500/25",
  green: "bg-green-500/10 text-green-700 dark:text-green-300 border-green-500/25",
};

const SIZE_STYLE = {
  sm: "h-9 w-9 rounded-lg text-xs",
  md: "h-12 w-12 rounded-xl text-sm",
  lg: "h-16 w-16 rounded-2xl text-base",
} as const;

export function CompanyLogo({
  company,
  size = "md",
  className,
}: {
  company: Pick<CompanyEntry, "slug" | "name" | "monogram" | "accent" | "logo">;
  size?: keyof typeof SIZE_STYLE;
  className?: string;
}) {
  if (company.logo) {
    return (
      <div
        className={cn(
          "relative shrink-0 overflow-hidden rounded-xl border border-border/70 bg-white dark:bg-muted/20 p-1.5 shadow-2xs",
          SIZE_STYLE[size],
          className
        )}
      >
        <Image
          src={company.logo}
          alt={`${company.name} logo`}
          fill
          className="object-contain p-1"
          sizes="64px"
        />
      </div>
    );
  }

  const brand = BRAND_ICONS[company.slug];
  if (brand) {
    const BrandIcon = brand.icon;
    return (
      <div
        className={cn(
          "flex shrink-0 items-center justify-center rounded-xl border border-border/70 bg-white p-2 shadow-2xs",
          SIZE_STYLE[size],
          className
        )}
        aria-hidden="true"
      >
        <BrandIcon className="h-full w-full" color={brand.color} />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center border font-black leading-none tracking-tight",
        ACCENT_STYLE[company.accent],
        SIZE_STYLE[size],
        className
      )}
      aria-hidden="true"
    >
      {company.monogram}
    </div>
  );
}
