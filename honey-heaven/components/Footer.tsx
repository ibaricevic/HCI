"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { ArrowRight } from "lucide-react";

const shopLinks = [
  { href: "/shop?category=honey", label: "Honey Varieties" },
  { href: "/shop?category=bee-products", label: "Bee Products" },
  { href: "/shop?category=gift-sets", label: "Gift Sets" },
  { href: "/shop", label: "All Products" },
];

const companyLinks = [
  { href: "/our-story", label: "Our Story" },
  { href: "/learn-and-visit", label: "Learn & Visit" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact & Community" },
];

const supportLinks = [
  { href: "/contact", label: "Contact Us" },
  { href: "/contact#faq", label: "FAQ" },
  { href: "/contact#shipping", label: "Shipping & Returns" },
  { href: "/cart", label: "Your Cart" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleSubscribe(e: FormEvent) {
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
    <footer className="honeycomb-bg-light relative bg-honey-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="clip-hex flex h-10 w-10 items-center justify-center bg-white/10">
                <Image
                  src="/hh-logo-tt.png"
                  alt="Honey Heaven logo"
                  width={32}
                  height={32}
                  className="h-8 w-8 object-contain"
                />
              </span>
              <span className="font-display text-base font-bold tracking-tight">
                HONEY HEAVEN
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-white/60">
              A family apiary in Croatia, raising bees and bottling raw honey
              the slow way — one harvest at a time.
            </p>
            <div className="mt-5 flex gap-3 text-base">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Honey Heaven on Instagram"
                className="clip-hex flex h-9 w-9 items-center justify-center bg-white/5 text-white/70 transition-colors hover:bg-honey-amber/20 hover:text-honey-amber"
              >
                <FaInstagram />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Honey Heaven on Facebook"
                className="clip-hex flex h-9 w-9 items-center justify-center bg-white/5 text-white/70 transition-colors hover:bg-honey-amber/20 hover:text-honey-amber"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Honey Heaven on YouTube"
                className="clip-hex flex h-9 w-9 items-center justify-center bg-white/5 text-white/70 transition-colors hover:bg-honey-amber/20 hover:text-honey-amber"
              >
                <FaYoutube />
              </a>
            </div>
          </div>

          {/* Shop */}
          <FooterColumn title="Shop" links={shopLinks} />
          {/* Company */}
          <FooterColumn title="Company" links={companyLinks} />
          {/* Support */}
          <FooterColumn title="Support" links={supportLinks} />

          {/* Newsletter */}
          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white/90">
              Newsletter
            </h3>
            <p className="mt-4 text-sm text-white/60">
              Seasonal harvest news, recipes, and workshop dates — no spam.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 flex flex-col gap-2">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/55 focus:border-honey-indigo focus:outline-none focus:ring-1 focus:ring-honey-indigo"
              />
              <button
                type="submit"
                disabled={submitting}
                className="flex items-center justify-center gap-1.5 rounded-lg bg-honey-indigo px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-honey-indigo/90 disabled:opacity-60"
              >
                {submitting ? "Subscribing…" : "Subscribe"}
                {!submitting && <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 border-t border-white/10 pt-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-xs text-white/60" suppressHydrationWarning>
            © {new Date().getFullYear()} Honey Heaven Family Farm, Croatia. All rights reserved.
          </p>
          <p className="text-xs text-white/60">Made with care in Istria 🐝</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white/90">
        {title}
      </h3>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-white/60 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
