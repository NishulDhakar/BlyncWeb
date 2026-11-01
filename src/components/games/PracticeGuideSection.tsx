import { getPracticeGuide } from "@/data/practiceGuides";
import PracticeSample from "./PracticeSample";

export default function PracticeGuideSection({ slug }: { slug: string }) {
  const guide = getPracticeGuide(slug);
  if (!guide) return null;
  const { prompt, context, options, correctIndex, explanation } = guide;

  return (
    <section id="practice-example" aria-labelledby={`${slug}-example-heading`} className="my-10 scroll-mt-20">
      <h2 id={`${slug}-example-heading`} className="mb-2 text-2xl font-semibold tracking-tight">Try a worked example</h2>
      <p className="mb-6 text-sm leading-7 text-muted-foreground">{guide.title}. This learning sample is separate from timed Pro practice and does not save a score.</p>
      <PracticeSample key={slug} sample={{ prompt, context, options, correctIndex, explanation }} />
      <h3 className="mb-4 mt-8 text-lg font-semibold">How to approach the next question</h3>
      <ol className="list-decimal space-y-3 pl-5 text-sm leading-7 text-muted-foreground">
        {guide.steps.map((step) => <li key={step} className="pl-1">{step}</li>)}
      </ol>
      <div className="mt-7 rounded-xl border border-border bg-secondary/40 p-5">
        <h3 className="mb-3 text-base font-semibold">Common mistakes to avoid</h3>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-muted-foreground">
          {guide.mistakes.map((mistake) => <li key={mistake}>{mistake}</li>)}
        </ul>
      </div>
    </section>
  );
}
