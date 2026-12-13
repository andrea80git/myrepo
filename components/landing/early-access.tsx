"use client";

import { FormEvent, useState } from "react";

export function EarlyAccess() {
  const [name, setName] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const submittedName = String(data.get("name") ?? "").trim();
    setName(submittedName);
  }

  return (
    <section id="early-access" className="scroll-mt-24 px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-xl">
        <p className="text-xs font-medium tracking-[0.22em] text-bronze uppercase">Early access</p>
        <h2 className="mt-4 font-serif text-4xl tracking-tight text-ink md:text-5xl">
          Be among the first to see it clearly.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Leave your name and email. We will write when a place opens.
        </p>

        {name ? (
          <div
            role="status"
            className="mt-10 rounded-2xl border border-line bg-card px-6 py-8"
          >
            <p className="font-serif text-2xl tracking-tight text-ink">
              You&apos;re on the list, {name}.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              We will write when early access opens. This preview confirms your
              request on this page only. It is not sent or stored.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-10 space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-ink">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Maya Ellison"
                className="mt-2 w-full rounded-xl border border-line bg-card px-4 py-3 text-ink outline-none placeholder:text-muted/60"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-ink">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="maya@example.com"
                className="mt-2 w-full rounded-xl border border-line bg-card px-4 py-3 text-ink outline-none placeholder:text-muted/60"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper transition-opacity hover:opacity-90"
            >
              Request access
            </button>
            <p className="text-xs leading-relaxed text-muted">
              This preview confirms your request on this page only. Nothing is sent or stored.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
