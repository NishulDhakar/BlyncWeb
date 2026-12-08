// Server Component — no client JS shipped

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "../common/Container";
import { Button } from "../ui/button";

export default function CtaBanner() {
  return (
    <section className="pb-20 sm:pb-28">
      <Container>
        <div className="flex flex-col items-center gap-6 rounded-3xl bg-primary px-6 py-12 text-center text-primary-foreground sm:px-12 sm:py-16">
          <h2 className="max-w-2xl font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Your first round takes three minutes.
          </h2>
          <p className="max-w-xl text-base leading-7 text-primary-foreground/80">
            Play the Switch Challenge now and see where you stand before the real assessment.
          </p>
          <Button asChild size="lg" variant="secondary" className="h-12 rounded-xl px-6 text-base font-semibold">
            <Link href="/play/switch-challenge">
              Play free
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
