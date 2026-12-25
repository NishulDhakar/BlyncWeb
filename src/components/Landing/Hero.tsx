import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import { landingIntro } from "@/data/landing";
import { getPlatformStats } from "@/features/stats/platformStats";
import HeroInstall from "./HeroInstall";
import SwitchDemo from "./SwitchDemo";

function LiveCount({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
      <dd className="font-heading text-xl font-bold tabular-nums text-foreground sm:text-2xl">{value}</dd>
    </div>
  );
}

async function LiveCounts() {
  const stats = await getPlatformStats();
  if (!stats) return null;
  return (
    <>
      <LiveCount label="Students" value={stats.users} />
      <LiveCount label="Rounds played" value={stats.rounds} />
    </>
  );
}

export default function Hero() {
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
            {landingIntro}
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
            {/* The counts need the database. Waiting for them here, not in the
                page, keeps the opening copy ahead of the footer in the HTML. */}
            <Suspense
              fallback={
                <>
                  <LiveCount label="Students" value="…" />
                  <LiveCount label="Rounds played" value="…" />
                </>
              }
            >
              <LiveCounts />
            </Suspense>
            <div>
              <dt className="text-xs font-medium text-muted-foreground">Pro from</dt>
              <dd className="font-heading text-xl font-bold tabular-nums text-foreground sm:text-2xl">₹49/mo</dd>
            </div>
          </dl>

          <HeroInstall />
        </div>

        <SwitchDemo />
      </div>
    </section>
  );
}
