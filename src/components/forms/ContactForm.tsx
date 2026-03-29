"use client";

export function ContactForm() {
  return (
    <form className="mt-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-slate-700">
          Name
        </label>
        <input
          id="name"
          type="text"
          className="mt-1 w-full rounded-lg border border-slate-300/90 bg-white px-4 py-2 text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/25"
          placeholder="Your name"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-slate-700">
          Email
        </label>
        <input
          id="email"
          type="email"
          className="mt-1 w-full rounded-lg border border-slate-300/90 bg-white px-4 py-2 text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/25"
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-slate-700">
          Phone
        </label>
        <input
          id="phone"
          type="tel"
          className="mt-1 w-full rounded-lg border border-slate-300/90 bg-white px-4 py-2 text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/25"
          placeholder="Your phone"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-slate-700">
          Message
        </label>
        <textarea
          id="message"
          rows={4}
          className="mt-1 w-full rounded-lg border border-slate-300/90 bg-white px-4 py-2 text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/25"
          placeholder="Describe your signage requirements..."
        />
      </div>
      <button
        type="submit"
        className="rounded-lg bg-amber-500 px-6 py-3 font-semibold text-slate-950 shadow-sm transition hover:bg-amber-400"
      >
        Send Enquiry
      </button>
    </form>
  );
}
