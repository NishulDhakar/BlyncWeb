"use client";

import { useId, useState } from "react";
import { CheckCircle2, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PracticeGuide } from "@/data/practiceGuides";
import { cn } from "@/lib/utils";

type Sample = Pick<PracticeGuide, "prompt" | "context" | "options" | "correctIndex" | "explanation">;

export default function PracticeSample({ sample }: { sample: Sample }) {
  const id = useId();
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const correct = selected === sample.correctIndex;

  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Free learning sample · Untimed · No account needed</p>
      <dl className="mb-6 grid gap-3 sm:grid-cols-2">
        {sample.context.map((item) => (
          <div key={item.label} className="rounded-xl bg-secondary/60 p-4">
            <dt className="text-xs text-muted-foreground">{item.label}</dt>
            <dd className="mt-2 text-base font-semibold leading-7">{item.value}</dd>
          </div>
        ))}
      </dl>
      <form onSubmit={(event) => { event.preventDefault(); if (selected !== null) setSubmitted(true); }}>
        <fieldset>
          <legend className="mb-4 text-base font-medium leading-7">{sample.prompt}</legend>
          <div className="space-y-2">
            {sample.options.map((option, index) => (
              <label key={option} className={cn("flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm leading-6 transition-colors", selected === index ? "border-primary bg-secondary" : "border-border hover:bg-accent")}>
                <input type="radio" name={id} value={index} checked={selected === index} onChange={() => { setSelected(index); setSubmitted(false); }} className="size-4 shrink-0 accent-current" />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button type="submit" disabled={selected === null} className="min-h-11">Check my answer</Button>
          {submitted && <Button type="button" variant="outline" className="min-h-11" onClick={() => { setSelected(null); setSubmitted(false); }}><RotateCcw aria-hidden="true" className="size-4" />Try again</Button>}
        </div>
      </form>
      <div role="status" aria-atomic="true">
        {submitted && (
          <div className="mt-5 rounded-xl border border-border bg-secondary/60 p-4">
            <p className="flex items-center gap-2 font-semibold">{correct && <CheckCircle2 aria-hidden="true" className="size-4" />}{correct ? "Correct. Here is why." : "Not quite. Let’s work through it."}</p>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">{sample.explanation}</p>
          </div>
        )}
      </div>
      <details className="mt-5 border-t border-border pt-4">
        <summary className="cursor-pointer py-2 text-sm font-medium">Read the worked solution</summary>
        <p className="mt-2 text-sm leading-7 text-muted-foreground">{sample.explanation}</p>
      </details>
    </div>
  );
}
