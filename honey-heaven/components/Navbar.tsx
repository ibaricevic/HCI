"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { toast } from "sonner";
import CartBadge from "@/components/cart/CartBadge";
import { useAuthUser, clearAuthUser } from "@/lib/auth";

const NAV_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/blog", label: "Blog" },
  { href: "/our-story", label: "Our Story" },
  { href: "/learn-and-visit", label: "Learn & Visit" },
  { href: "/contact", label: "Contact & Community" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const user = useAuthUser();

  function handleLogout() {
    clearAuthUser();
    toast.success("You've been logged out.");
    closeMenu();
  }

  // Subtle shadow once the page has scrolled, per the mockup.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-honey-navy transition-shadow ${
        scrolled ? "shadow-lg shadow-black/20" : ""
      }`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        {/* Logo + wordmark */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <Image
            src="/hh-logo-tt.png"
            alt="Honey Heaven logo"
            width={44}
            height={44}
            quality={100}
            priority
            className="h-11 w-11 object-contain"
          />
          <span className="font-serif text-lg font-bold tracking-wide text-white sm:text-xl">
            HONEY HEAVEN
          </span>
        </Link>

        {/* Center-right links (desktop) */}
        <div className="hidden flex-1 items-center justify-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/90 transition-colors hover:text-honey-dark"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Far right: auth + cart (desktop) */}
        <div className="hidden shrink-0 items-center gap-5 lg:flex">
          <CartBadge />
          {user ? (
            <>
              <Link
                href="/account"
                className="text-sm text-white/90 transition-colors hover:text-white"
              >
                Hi, {user.name.split(" ")[0]}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="text-sm text-white/80 transition-colors hover:text-white"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm text-white/80 transition-colors hover:text-white"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="rounded-lg bg-honey-indigo px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-honey-indigo/90"
              >
                Sign up
              </Link>
            </>
          )}
        </div>

        {/* Mobile: cart + hamburger */}
        <div className="flex items-center gap-4 lg:hidden">
          <CartBadge />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="text-white"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile slide-in menu */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-honey-navy lg:hidden">
          <div className="flex flex-col px-4 py-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="py-3 text-center font-medium text-white/90 hover:text-honey-dark"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-3 border-t border-white/10 pt-4">
              {user ? (
                <>
                  <Link
                    href="/account"
                    onClick={closeMenu}
                    className="py-2 text-center text-sm text-white/90 hover:text-white"
                  >
                    Hi, {user.name.split(" ")[0]}
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="rounded-lg border border-white/20 px-5 py-2.5 text-center text-sm font-semibold text-white/90 hover:bg-white/5"
                  >
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={closeMenu}
                    className="py-2 text-center text-sm text-white/80 hover:text-white"
                  >
                    Log in
                  </Link>
                  <Link
                    href="/signup"
                    onClick={closeMenu}
                    className="rounded-lg bg-honey-indigo px-5 py-2.5 text-center text-sm font-semibold text-white hover:bg-honey-indigo/90"
                  >
                    Sign up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
