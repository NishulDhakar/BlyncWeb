interface FaqEntry {
  question: string;
  answer: string;
}

/**
 * Visible FAQ plus matching FAQPage JSON-LD. Both come from the same entries,
 * so the markup can never describe questions that are not on the page.
 */
export default function CompanyFaq({ heading, entries }: { heading: string; entries: readonly FaqEntry[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entries.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: { "@type": "Answer", text: entry.answer },
    })),
  };

  return (
    <section className="mb-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <h2 className="mb-6 text-2xl font-semibold">{heading}</h2>
      <dl className="space-y-5">
        {entries.map((entry) => (
          <div key={entry.question} className="rounded-xl border border-border/50 bg-muted/20 p-5">
            <dt className="mb-2 text-base font-semibold text-foreground">{entry.question}</dt>
            <dd className="text-sm leading-relaxed text-muted-foreground">{entry.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
