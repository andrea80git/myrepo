export function SiteFooter() {
  return (
    <footer className="border-t border-line px-6 py-10 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-serif text-lg tracking-tight text-ink">Held Accountable</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
            AI-powered financial intelligence that helps you increase your net worth,
            improve your well-being, and avoid surprises.
          </p>
        </div>
        <p className="max-w-xs text-xs leading-relaxed text-muted">
          Planning intelligence, not tax, lending, or investment advice.
        </p>
      </div>
    </footer>
  );
}
