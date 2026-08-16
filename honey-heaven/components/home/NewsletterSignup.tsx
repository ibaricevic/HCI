"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Mail } from "lucide-react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setSubmitting(true);
    window.setTimeout(() => {
      toast.success("You're subscribed! Watch your inbox for our next harvest update.");
      setEmail("");
      setSubmitting(false);
    }, 500);
  }

  return (
    <section className="bg-honey-navy">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 px-4 py-16 text-center sm:px-6 lg:px-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-honey-indigo/20">
          <Mail className="h-6 w-6 text-honey-dark" aria-hidden="true" />
        </div>
        <h2 className="font-serif text-3xl font-semibold text-white sm:text-4xl">
          Join the hive
        </h2>
        <p className="max-w-md text-white/70">
          Seasonal harvest updates, new blog posts and workshop dates — straight
          to your inbox, a few times a season.
        </p>
        <form
          onSubmit={handleSubmit}
          className="mt-2 flex w-full max-w-md flex-col gap-3 sm:flex-row"
        >
          <label htmlFor="home-newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="home-newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full flex-1 rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-honey-indigo focus:outline-none focus:ring-1 focus:ring-honey-indigo"
          />
          <button
            type="submit"
            disabled={submitting}
            className="shrink-0 rounded-lg bg-honey-indigo px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-honey-indigo/90 disabled:opacity-60"
          >
            {submitting ? "Subscribing…" : "Subscribe"}
          </button>
        </form>
      </div>
    </section>
  );
}
