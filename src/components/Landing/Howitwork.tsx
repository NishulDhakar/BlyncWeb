// Server Component — no client JS shipped

import { landingSteps } from "@/data/landing";
import Container from "../common/Container";
import { SectionHeading } from "./_ui";

export default function HowItWorks() {
  return (
    <section className="border-y border-border bg-secondary/50 py-16 sm:py-24">
      <Container>
        <SectionHeading kicker="How it works" title="Three steps, every day." />
        <ol className="mx-auto mt-12 grid max-w-5xl gap-8 sm:grid-cols-3 sm:gap-6">
          {landingSteps.map((step, index) => (
            <li key={step.title} className="text-center sm:text-left">
              <span className="mx-auto flex size-10 items-center justify-center rounded-full bg-primary font-heading text-base font-bold text-primary-foreground sm:mx-0">
                {index + 1}
              </span>
              <h3 className="mt-4 font-heading text-lg font-bold">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.desc}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
