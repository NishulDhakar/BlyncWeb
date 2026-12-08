// Server Component — no client JS shipped

import Container from "../common/Container";
import { SectionHeading } from "./_ui";

const testimonials = [
  {
    name: "Akshay",
    role: "B.Tech AIML, TIT Bhopal",
    content:
      "The dedicated practice for cognitive games gave me a real edge. I walked into the actual assessment already knowing the logic.",
  },
  {
    name: "Shubham Kumar",
    role: "Engineering student",
    content:
      "Excellent for pattern recognition puzzles. The difficulty progression is spot on for placement tests.",
  },
  {
    name: "Priya Sharma",
    role: "B.Tech IT, LNCT Bhopal",
    content:
      "A platform that cuts through the noise. Direct, relevant practice with no distractions.",
  },
  {
    name: "Lovlesh",
    role: "B.Tech CSE",
    content:
      "Structured and effective. It turned a stressful prep process into a systematic routine.",
  },
  {
    name: "Vishal",
    role: "B.Tech CSE",
    content:
      "Clean interface, and the games accurately reflect the cognitive tests major recruiters use.",
  },
  {
    name: "Siya",
    role: "B.Tech IT",
    content:
      "Highly recommended for anyone serious about improving problem-solving speed and accuracy.",
  },
];

export default function Testimonial() {
  return (
    <section className="border-t border-border py-16 sm:py-24">
      <Container>
        <SectionHeading kicker="From students" title="What candidates say." />

        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-3">
          {testimonials.slice(0, 3).map((t) => (
            <figure
              key={t.name}
              className="flex h-full flex-col rounded-2xl border border-border bg-card p-6"
            >
              <blockquote className="flex-1 text-base leading-7 text-foreground">
                &ldquo;{t.content}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span aria-hidden="true" className="flex size-9 items-center justify-center rounded-full bg-accent font-heading text-sm font-bold text-accent-foreground">
                  {t.name[0]}
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
