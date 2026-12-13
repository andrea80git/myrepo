const watches = [
  {
    title: "Income",
    body: "Pay, variable earnings, and benefits that change the picture.",
  },
  {
    title: "Cash",
    body: "Checking, savings, and money that has been sitting still.",
  },
  {
    title: "Debts",
    body: "Mortgages, cards, and loans, priced against what the cash could do.",
  },
  {
    title: "Property",
    body: "Equity, rates, rents, and what a move would require.",
  },
  {
    title: "Insurance",
    body: "Renewals and premium changes before they land in the budget.",
  },
  {
    title: "Outside events",
    body: "Rate moves, appraisals, and filings that touch something you own.",
  },
];

export function Watches() {
  return (
    <section id="what-it-watches" className="scroll-mt-24 px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-xl">
          <p className="text-xs font-medium tracking-[0.22em] text-bronze uppercase">
            What it watches
          </p>
          <h2 className="mt-4 font-serif text-4xl tracking-tight text-ink md:text-5xl">
            Your financial life, and the world that moves it.
          </h2>
        </div>
        <ul className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {watches.map((item) => (
            <li key={item.title} className="border-t border-line pt-5">
              <h3 className="font-serif text-2xl tracking-tight text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
