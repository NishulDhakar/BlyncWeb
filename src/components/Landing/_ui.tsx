// Shared building blocks for the landing page. Server-safe (no client JS).

import React from "react";
import { cn } from "@/lib/utils";

/** One heading scale for every landing section: Space Grotesk, tight, bold. */
export const landingHeadingClass =
  "font-heading text-3xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-5xl";

export const landingSubtitleClass =
  "mx-auto mt-4 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg";

/** Small uppercase pill label that sits above every section heading. */
export function Kicker({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-block text-xs font-bold uppercase tracking-widest text-primary",
        className,
      )}
    >
      {children}
    </span>
  );
}

/**
 * Section heading in the Timmo style: heavy sans on line one, a serif italic
 * accent on line two. Pass the accent as its own prop so callers stay tidy.
 */
export function SectionHeading({
  kicker,
  title,
  accent,
  description,
  align = "center",
  className,
}: {
  kicker?: string;
  title: React.ReactNode;
  accent?: React.ReactNode;
  description?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        align === "center" ? "mx-auto max-w-6xl text-center" : "max-w-6xl text-left",
        className,
      )}
    >
      {kicker ? <Kicker>{kicker}</Kicker> : null}
      <h2
        className={cn(
          landingHeadingClass,
          kicker && "mt-3",
        )}
      >
        {title}
        {accent ? (
          <>
            {" "}
            <span className="text-foreground">{accent}</span>
          </>
        ) : null}
      </h2>
      {description ? (
        <p
          className={cn(
            landingSubtitleClass,
            align === "left" && "mx-0",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

/** Card surface used across the feature / step / testimonial grids. */
export function PanelCard({
  children,
  className,
  interactive = true,
}: {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300",
        interactive && "hover:-translate-y-1 hover:shadow-md",
        className,
      )}
    >
      {children}
    </div>
  );
}
