import Link from "next/link";
import { ArrowRight, Timer } from "lucide-react";
import { Button } from "../ui/button";
import HeroInstall from "./HeroInstall";

/**
 * A static round of the Switch Challenge, drawn in markup. It shows a visitor
 * what they will actually do before they click anything. Decorative only.
 */
function SwitchPreview() {
  // Operator "4 1 3 2" takes the 4th, 1st, 3rd, then 2nd symbol of the input.
  const input = ["A", "C", "F", "B"];
  const output = ["B", "A", "F", "C"];
  const options = ["2 4 1 3", "4 1 3 2", "3 1 2 4", "1 3 4 2"];
  const answer = 1;
  return (
    <div aria-hidden="true" className="pointer-events-none relative mx-auto w-full max-w-md select-none">
      <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-primary/10" />
      <div className="rounded-3xl border border-border bg-card p-4 shadow-[0_24px_60px_-30px_rgb(15_40_90/0.35)] sm:p-7">
        <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
          <span>Switch Challenge · Round 3</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 tabular-nums text-foreground">
            <Timer className="size-3.5" />
            0:14
          </span>
        </div>
        <div className="mt-6 flex flex-wrap items-end justify-center gap-x-1.5 gap-y-3 sm:justify-between sm:gap-2">
          <SymbolRow label="Input" values={input} />
          <div className="flex flex-col items-center">
            <span className="flex size-8 sm:size-10 items-center justify-center rounded-xl border-2 border-dashed border-primary/50 font-heading text-lg font-bold text-primary">?</span>
          </div>
          <SymbolRow label="Output" values={output} />
        </div>
        <p className="mt-6 text-center text-sm font-medium text-muted-foreground">Which operator turns input into output?</p>
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          {options.map((op, i) => (
            <span
              key={op}
              className={
                i === answer
                  ? "flex h-12 items-center justify-center rounded-xl border-2 border-primary bg-accent font-mono text-base font-bold tracking-widest text-accent-foreground"
                  : "flex h-12 items-center justify-center rounded-xl border border-border bg-secondary font-mono text-base font-bold tracking-widest text-foreground"
              }
            >
              {op}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function SymbolRow({ label, values }: { label: string; values: string[] }) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{label}</span>
      <div className="flex gap-0.5 sm:gap-1">
        {values.map((v, i) => (
          <span key={i} className="flex size-8 items-center justify-center rounded-md bg-secondary font-mono text-sm font-bold text-foreground sm:size-10 sm:rounded-lg sm:text-base">
            {v}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Hero({ stats }: { stats: { users: string; rounds: string } | null }) {
  return (
    <section className="relative isolate overflow-hidden border-b border-border">
      <div aria-hidden="true" className="bg-grid-soft pointer-events-none absolute inset-0 -z-10" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 [&>*]:min-w-0 pb-16 pt-28 sm:px-6 sm:pt-32 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pb-24">
        <div className="text-center lg:text-left">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Capgemini · Cognizant · Accenture
          </p>
          <h1 className="mt-4 font-heading text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Practise the Capgemini, Cognizant and Accenture game rounds before the real one.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg lg:mx-0">
            Short, timed drills that work like the Switch, Grid, Digit and Motion
            games in placement assessments. Start with a free round, no card needed.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Button asChild size="lg" className="h-12 w-full rounded-xl px-6 text-base font-semibold sm:w-auto">
              <Link href="/play/switch-challenge">
                Play Switch Challenge free
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="h-12 w-full rounded-xl px-5 text-base font-semibold sm:w-auto">
              <Link href="/games">Browse all games</Link>
            </Button>
          </div>

          <dl className="mx-auto mt-10 grid max-w-md grid-cols-3 gap-4 text-center sm:gap-8 lg:mx-0 lg:text-left">
            {stats && (
              <>
            <div>
              <dt className="text-xs font-medium text-muted-foreground">Students</dt>
              <dd className="font-heading text-xl font-bold tabular-nums text-foreground sm:text-2xl">{stats.users}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted-foreground">Rounds played</dt>
              <dd className="font-heading text-xl font-bold tabular-nums text-foreground sm:text-2xl">{stats.rounds}</dd>
            </div>
              </>
            )}
            <div>
              <dt className="text-xs font-medium text-muted-foreground">Pro from</dt>
              <dd className="font-heading text-xl font-bold tabular-nums text-foreground sm:text-2xl">₹49/mo</dd>
            </div>
          </dl>

          <HeroInstall />
        </div>

        <SwitchPreview />
      </div>
    </section>
  );
}
