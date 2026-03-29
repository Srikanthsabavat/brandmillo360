"use client";

export function NewsletterForm() {
  return (
    <form className="mt-3 flex flex-col gap-2 sm:flex-row" onSubmit={(e) => e.preventDefault()}>
      <input
        type="email"
        placeholder="Your email"
        className="min-w-0 flex-1 rounded-lg border border-slate-300/90 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/25"
      />
      <button
        type="submit"
        className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-medium text-slate-950 shadow-sm transition hover:bg-amber-400"
      >
        Sign up
      </button>
    </form>
  );
}
