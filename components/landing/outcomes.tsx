const outcomes = [
  {
    title: "Increase your net worth",
    body: "See the decisions that move what you own, and the cost of leaving them unmade.",
  },
  {
    title: "Improve your well-being",
    body: "Cash, obligations, and goals in one calm picture, so money is less of a background worry.",
  },
  {
    title: "Avoid surprises",
    body: "Changes that matter reach you while there is still time to act.",
  },
];

export function Outcomes() {
  return (
    <section aria-label="Outcomes" className="px-6 pb-8 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
        {outcomes.map((outcome) => (
          <article key={outcome.title} className="bg-card px-6 py-8 md:px-8 md:py-10">
            <h2 className="font-serif text-2xl tracking-tight text-ink">{outcome.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">{outcome.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
