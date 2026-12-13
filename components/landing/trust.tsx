const points = [
  {
    title: "Your data stays with you",
    body: "The picture exists for your decisions. It is a private view of your finances, kept for you.",
  },
  {
    title: "Only what is material",
    body: "An alert has to clear an impact worth your attention. The rest stays quiet.",
  },
  {
    title: "Planning intelligence",
    body: "Estimates you can trace to an assumption. Not tax, lending, or investment advice.",
  },
];

export function Trust() {
  return (
    <section aria-label="Trust" className="px-6 pb-8 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-10 rounded-3xl bg-ink px-6 py-12 text-paper sm:grid-cols-3 md:gap-12 md:px-12 md:py-16">
        {points.map((point) => (
          <article key={point.title}>
            <h2 className="font-serif text-2xl tracking-tight">{point.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-paper/75 md:text-base">{point.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
