const links = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#what-it-watches", label: "What it watches" },
  { href: "#early-access", label: "Early access" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line/80 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 py-4 md:px-10">
        <a href="#top" className="font-serif text-lg tracking-tight text-ink">
          Held Accountable
        </a>
        <nav aria-label="Page" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
