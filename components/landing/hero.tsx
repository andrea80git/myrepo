export function Hero() {
  return (
    <section className="px-6 pt-16 pb-20 md:px-10 md:pt-28 md:pb-28">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-medium tracking-[0.22em] text-bronze uppercase">
          AI-Powered Financial Intelligence
        </p>
        <h1 className="mt-6 max-w-4xl font-serif text-[3.25rem] leading-[0.95] tracking-tight text-ink sm:text-7xl md:text-8xl">
          Held Accountable
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
          A platform that proactively helps you increase your net worth, improve
          your financial well-being, and avoid surprises. It continuously
          understands your financial life, monitors changes in the world around
          you, and identifies opportunities you may have otherwise missed.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#early-access"
            className="inline-flex items-center rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper transition-opacity hover:opacity-90"
          >
            Request early access
          </a>
          <a
            href="#how-it-works"
            className="inline-flex items-center px-2 py-3 text-sm text-muted transition-colors hover:text-ink"
          >
            See how it works
          </a>
        </div>
      </div>
    </section>
  );
}
