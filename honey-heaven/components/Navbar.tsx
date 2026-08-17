"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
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
  const pathname = usePathname();
  const closeMenu = () => setMenuOpen(false);
  const user = useAuthUser();

  function handleLogout() {
    clearAuthUser();
    toast.success("You've been logged out.");
    closeMenu();
  }

  // The bar floats free of the viewport edge and pills up once the page
  // has scrolled — flush and square at the very top, rounded once it lifts.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open. (Each mobile link also
  // calls closeMenu directly on click, so the menu already closes on the
  // common navigation path without needing a route-change effect here.)
  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full">
      <div
        className={`mx-auto transition-[max-width,padding] duration-300 ${
          scrolled ? "max-w-6xl px-3 pt-3 sm:px-4" : "max-w-full px-0 pt-0"
        }`}
      >
        <nav
          className={`honeycomb-bg-light bg-honey-navy px-4 transition-[border-radius,box-shadow,padding] duration-300 sm:px-6 lg:px-8 ${
            scrolled
              ? "rounded-full py-2.5 shadow-lg shadow-black/30 ring-1 ring-white/10"
              : "rounded-none border-b border-white/5 py-3.5"
          }`}
          aria-label="Main navigation"
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            {/* Logo + wordmark */}
            <Link href="/" className="group flex shrink-0 items-center gap-2.5">
              <span className="clip-hex flex h-11 w-11 items-center justify-center bg-honey-amber/15 transition-colors group-hover:bg-honey-amber/25">
                <Image
                  src="/hh-logo-tt.png"
                  alt="Honey Heaven logo"
                  width={36}
                  height={36}
                  quality={100}
                  priority
                  className="h-9 w-9 object-contain"
                />
              </span>
              <span className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
                HONEY HEAVEN
              </span>
            </Link>

            {/* Center-right links (desktop) */}
            <div className="hidden flex-1 items-center justify-center gap-1 lg:flex">
              {NAV_LINKS.map((link) => {
                const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      active ? "bg-white/10 text-white" : "text-white/75 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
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
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    Log in
                  </Link>
                  <Link
                    href="/signup"
                    className="rounded-full bg-honey-indigo px-5 py-2 text-sm font-semibold text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08)] transition-colors hover:bg-honey-indigo/90"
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
                aria-controls="mobile-menu"
                className="relative z-10 flex h-9 w-9 items-center justify-center text-white"
              >
                <Menu
                  className={`absolute h-6 w-6 transition-all duration-300 ${
                    menuOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
                  }`}
                  aria-hidden="true"
                />
                <X
                  className={`absolute h-6 w-6 transition-all duration-300 ${
                    menuOpen ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile slide-down menu — a detached floating card once the bar
            has pilled up, flush beneath it at the top of the page. */}
        <div
          id="mobile-menu"
          className={`grid overflow-hidden transition-[grid-template-rows,margin-top] duration-300 ease-out lg:hidden ${
            menuOpen ? "mt-2 grid-rows-[1fr]" : "mt-0 grid-rows-[0fr]"
          }`}
        >
          <div className="min-h-0">
            <div
              className={`honeycomb-bg-light flex flex-col bg-honey-navy px-4 py-4 transition-[border-radius,box-shadow] duration-300 ${
                scrolled
                  ? "rounded-2xl shadow-lg shadow-black/30 ring-1 ring-white/10"
                  : "rounded-none border-t border-white/10"
              }`}
            >
              {NAV_LINKS.map((link, i) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  style={{ transitionDelay: menuOpen ? `${i * 40}ms` : "0ms" }}
                  className={`rounded-lg py-3 text-center font-medium text-white/90 transition-all duration-300 hover:bg-white/5 hover:text-white ${
                    menuOpen ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
                  }`}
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
                      className="rounded-full border border-white/20 px-5 py-2.5 text-center text-sm font-semibold text-white/90 hover:bg-white/5"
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
                      className="rounded-full bg-honey-indigo px-5 py-2.5 text-center text-sm font-semibold text-white hover:bg-honey-indigo/90"
                    >
                      Sign up
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
