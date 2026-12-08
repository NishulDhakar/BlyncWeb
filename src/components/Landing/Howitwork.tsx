// Server Component — no client JS shipped

import Container from "../common/Container";
import { SectionHeading } from "./_ui";

const steps = [
  {
    title: "Read the guide",
    desc: "Every game has a free page with the rules, a worked example and the traps people fall into.",
  },
  {
    title: "Play a timed round",
    desc: "Rounds run on the same clock as the assessment, so speed and accuracy improve together.",
  },
  {
    title: "Check your score",
    desc: "See your accuracy after every round and where you sit on the leaderboard. Repeat the weak games.",
  },
];

export default function HowItWorks() {
  return (
    <section className="border-y border-border bg-secondary/50 py-16 sm:py-24">
      <Container>
        <SectionHeading kicker="How it works" title="Three steps, every day." />
        <ol className="mx-auto mt-12 grid max-w-5xl gap-8 sm:grid-cols-3 sm:gap-6">
          {steps.map((step, index) => (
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
