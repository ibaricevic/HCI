import type { Metadata } from "next";
import { Unbounded, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Toaster } from "@/components/ui/sonner";
import CursorBee from "@/components/common/CursorBee";
import { CartProvider } from "@/lib/context/CartContext";

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const siteUrl = "https://honey-heaven-xi.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Honey Heaven | Raw, Hand-Harvested Honey from a Family Apiary in Croatia",
    template: "%s | Honey Heaven",
  },
  description:
    "Raw honey, bee pollen, propolis and royal jelly from a three-generation family apiary in Istria and Dalmatia, Croatia. Every hive tended by hand — shop online, take the Honey Finder quiz, or book a farm visit.",
  keywords: [
    "raw honey Croatia",
    "family apiary",
    "Istria honey",
    "acacia honey",
    "beekeeping workshop Croatia",
    "bee pollen",
    "propolis tincture",
    "honey gift set",
  ],
  authors: [{ name: "Honey Heaven" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Honey Heaven",
    title: "Honey Heaven | Raw, Hand-Harvested Honey from a Family Apiary in Croatia",
    description:
      "Three generations, one apiary. Raw honey, bee products and gift sets, hand-harvested across Istria and Dalmatia.",
    images: [{ url: "/images/farm/beekeeper-family.jpg", width: 1200, height: 900, alt: "The family tending hives at Honey Heaven" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Honey Heaven | Family Apiary in Croatia",
    description: "Raw honey, bee products and gift sets, hand-harvested across Istria and Dalmatia.",
    images: ["/images/farm/beekeeper-family.jpg"],
  },
  icons: {
    icon: "/hh-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${unbounded.variable} ${manrope.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {/*
          THESIS: Honey is engineered by bees into a hexagonal lattice — this
          site adopts that lattice as its own structural grid, refusing the
          soft cream-serif "artisan food" template every competitor wears.
          OWN-WORLD: Deep navy + warm cream fields carrying confident
          amber/gold hex-modules; hard-edged real photography snapped into
          hex cells; Unbounded (display) + Manrope (body) + JetBrains Mono
          (batch stamps); thin structural rules, no soft-shadow-only cards.
          STORY: A visitor sees real hives/family/jars locked into an
          engineered comb grid, understands this is a working three-
          generation apiary, and can shop, take the Honey Finder quiz, or
          book a visit without friction.
          FIRST VIEWPORT: Full-bleed hex-cropped hive/family photo, headline
          snapping across hex cells top-left, subhead + dual CTA bottom-left,
          batch-stamp micro-detail bottom-right, sticky navy nav above.
          FORM: The Comb System — hex-grid structural language, candidate #5
          of 7 own-list, seed key 7a9d88df, raised with seasonal light-shift,
          batch-ledger trust stamps, full-bleed family portraiture, and
          hard-edged photo+color-bar modularity (competitive challenger).
          FINISH: unreviewed and undocumented is unfinished; this build ends
          with the finish review, the verdict, DESIGN.md, and every shipping
          raster carrying its provenance.
        */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-honey-indigo focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <CartProvider>
          <Navbar />
          <main id="main-content" className="min-h-screen">
            {children}
          </main>
          <Footer />
        </CartProvider>
        <Toaster position="bottom-right" richColors />
        <CursorBee />
      </body>
    </html>
  );
}
