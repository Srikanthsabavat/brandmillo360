"use client";

export function ContactForm() {
  return (
    <form className="mt-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-slate-400">Name</label>
        <input
          id="name"
          type="text"
          className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
          placeholder="Your name"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-slate-400">Email</label>
        <input
          id="email"
          type="email"
          className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-slate-400">Phone</label>
        <input
          id="phone"
          type="tel"
          className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
          placeholder="Your phone"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-slate-400">Message</label>
        <textarea
          id="message"
          rows={4}
          className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
          placeholder="Describe your signage requirements..."
        />
      </div>
      <button
        type="submit"
        className="rounded-lg bg-amber-500 px-6 py-3 font-semibold text-slate-950 hover:bg-amber-400"
      >
        Send Enquiry
      </button>
    </form>
  );
}
