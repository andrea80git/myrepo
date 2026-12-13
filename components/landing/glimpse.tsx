const figures = [
  { label: "Cash on hand", value: "$86,400" },
  { label: "Emergency reserve", value: "$28,200" },
  { label: "Above the reserve", value: "$58,200" },
  { label: "Mortgage rate", value: "7.15%" },
  { label: "Savings yield", value: "4.10%" },
];

export function Glimpse() {
  return (
    <section aria-label="Product glimpse" className="px-6 pb-8 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 rounded-3xl border border-line bg-card px-6 py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:gap-16 md:px-12 md:py-14">
        <div>
          <p className="text-xs font-medium tracking-[0.22em] text-bronze uppercase">
            An opportunity, named
          </p>
          <h2 className="mt-4 font-serif text-4xl tracking-tight text-ink md:text-5xl">
            Idle cash beside a costly mortgage.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
            Most of the value is a relationship you already have, seen clearly.
            Cash earning little, sitting against a mortgage that costs more.
          </p>
        </div>

        <article className="rounded-2xl border border-line bg-paper p-6 shadow-[0_1px_0_rgba(12,20,36,0.04)]">
          <p className="text-xs tracking-[0.16em] text-muted uppercase">Illustration</p>
          <h3 className="mt-3 font-serif text-2xl tracking-tight text-ink">
            What doing nothing costs
          </h3>
          <dl className="mt-6 space-y-3 text-sm">
            {figures.map((figure) => (
              <div key={figure.label} className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                <dt className="text-muted">{figure.label}</dt>
                <dd className="font-medium text-ink tabular-nums">{figure.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 font-serif text-4xl tracking-tight text-ink tabular-nums">
            $1,780
            <span className="ml-2 font-sans text-sm font-normal tracking-normal text-muted">
              a year
            </span>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Interest you keep paying on money held above the reserve. Putting
            that excess toward the mortgage keeps the reserve intact.
          </p>
          <p className="mt-5 rounded-xl bg-emerald-soft px-4 py-3 text-sm leading-relaxed text-emerald">
            Revisit when the reserve, the rate, or the cash balance changes.
          </p>
          <p className="mt-4 text-xs leading-relaxed text-muted">
            Illustrative figures for a sample household. Planning intelligence, not advice.
          </p>
        </article>
      </div>
    </section>
  );
}
