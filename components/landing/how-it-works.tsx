const steps = [
  {
    number: "01",
    title: "Understand your financial life",
    body: "Income, cash, investments, property, insurance, debts, and the goals that connect them stay in one continuous picture.",
  },
  {
    number: "02",
    title: "Monitor the world around you",
    body: "Rates, premiums, appraisals, and markets are mapped to the balances they actually touch.",
  },
  {
    number: "03",
    title: "Identify what you might miss",
    body: "Each opportunity says what happened, why it matters, what doing nothing costs, and when to look again.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-medium tracking-[0.22em] text-bronze uppercase">How it works</p>
        <h2 className="mt-4 max-w-xl font-serif text-4xl tracking-tight text-ink md:text-5xl">
          A picture that stays current, and speaks up when it should.
        </h2>
        <ol className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
          {steps.map((step) => (
            <li key={step.number}>
              <p className="font-serif text-sm tracking-wide text-emerald">{step.number}</p>
              <h3 className="mt-3 font-serif text-2xl tracking-tight text-ink">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
