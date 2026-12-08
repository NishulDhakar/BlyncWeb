// Server Component — a short, honest summary of the two plans. The full
// comparison and checkout live on /pricing.

import Link from "next/link";
import { Check } from "lucide-react";
import Container from "../common/Container";
import { Button } from "../ui/button";
import { SectionHeading } from "./_ui";

const FREE = [
  "Rules, guides and worked examples for every game",
  "Switch Challenge, fully playable",
  "Public leaderboards",
];

const PRO = [
  "Every assessment game, unlimited rounds",
  "Timed rounds with real scoring rules",
  "Score history and speed breakdown",
];

export default function PlansTeaser() {
  return (
    <section aria-labelledby="plans-heading" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          kicker="Pricing"
          title={<span id="plans-heading">Start free. Upgrade when you are ready.</span>}
        />
        <div className="mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-2">
          <div className="flex flex-col rounded-2xl border border-border bg-card p-6 sm:p-8">
            <p className="text-sm font-semibold text-muted-foreground">Free</p>
            <p className="mt-2 font-heading text-4xl font-bold">₹0</p>
            <ul className="mt-6 flex-1 space-y-3 text-sm">
              {FREE.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                  {item}
                </li>
              ))}
            </ul>
            <Button asChild variant="outline" size="lg" className="mt-8 h-11 rounded-xl font-semibold">
              <Link href="/play/switch-challenge">Play the free game</Link>
            </Button>
          </div>

          <div className="flex flex-col rounded-2xl border-2 border-primary bg-card p-6 sm:p-8">
            <p className="text-sm font-semibold text-primary">Pro</p>
            <p className="mt-2 font-heading text-4xl font-bold">
              ₹49<span className="text-base font-medium text-muted-foreground">/month</span>
            </p>
            <p className="mt-1 text-sm text-muted-foreground">or ₹199 for 6 months</p>
            <ul className="mt-6 flex-1 space-y-3 text-sm">
              {PRO.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
            <Button asChild size="lg" className="mt-8 h-11 rounded-xl font-semibold">
              <Link href="/pricing">See Pro plans</Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
