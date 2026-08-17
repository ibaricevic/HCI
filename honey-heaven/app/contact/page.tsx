import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/contact/contact-form";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MapPin, Phone, Mail, Clock, Truck, Instagram, CalendarDays } from "lucide-react";
import NewsletterSignup from "@/components/home/NewsletterSignup";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";

export const metadata: Metadata = {
  title: "Contact Us — Questions, Tours & Wholesale",
  description:
    "Get in touch with Honey Heaven. Questions about our products, farm tours, or wholesale inquiries — we'd love to hear from you.",
};

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    details: ["Honey Heaven Farm", "Countryside Road 42", "52440 Poreč, Istria, Croatia"],
  },
  {
    icon: Phone,
    title: "Call Us",
    details: ["+385 12 345 6789", "Mon-Fri: 9:00 - 17:00"],
  },
  {
    icon: Mail,
    title: "Email Us",
    details: ["hello@honeyheaven.hr", "orders@honeyheaven.hr"],
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: ["Monday - Friday: 9:00 - 17:00", "Saturday: 10:00 - 14:00", "Sunday: Closed"],
  },
];

const faqs = [
  {
    question: "How should I store my honey?",
    answer: "Store honey at room temperature in a dry place, away from direct sunlight. Avoid refrigeration as it can speed up crystallization. Properly stored honey can last indefinitely!",
  },
  {
    question: "Why has my honey crystallized?",
    answer: "Crystallization is a natural process and actually a sign of pure, raw honey. To return it to liquid form, gently warm the jar in a bowl of warm water (not boiling). Never microwave honey as it destroys beneficial enzymes.",
  },
  {
    question: "Do you ship internationally?",
    answer: "Yes! We ship throughout the European Union. International shipping typically takes 5-10 business days. Shipping costs are calculated at checkout based on your location and order weight.",
  },
  {
    question: "Are your products organic?",
    answer: "While we practice organic and sustainable beekeeping methods, we are not officially certified organic. Our bees forage freely in pristine Croatian countryside, and we never use chemicals or artificial additives.",
  },
  {
    question: "Can I visit your farm without booking?",
    answer: "We recommend booking in advance to ensure we can give you the best experience. For guided tours and workshops, advance booking is required. Contact us to schedule your visit!",
  },
  {
    question: "Do you offer wholesale pricing?",
    answer: "Yes, we work with select retailers and restaurants. Contact us at orders@honeyheaven.hr with details about your business for wholesale inquiries.",
  },
];

// A small honest mosaic of our own farm/product photography — not a live
// Instagram feed embed, which this project deliberately doesn't wire up
// (see PRODUCT.md: no real backend/API keys).
const galleryPhotos = [
  { src: "/images/products/raw-honeycomb.jpg", alt: "Raw honeycomb fresh from the hive" },
  { src: "/images/farm/beekeeper-family.jpg", alt: "The family at work in the apiary" },
  { src: "/images/products/lavender-honey.jpg", alt: "Lavender honey harvested on Hvar" },
  { src: "/images/products/beeswax-candles.jpg", alt: "Hand-poured beeswax candles" },
  { src: "/images/farm/honey-texture.jpg", alt: "Close-up of creamed honey texture" },
  { src: "/images/products/royal-jelly.png", alt: "A jar of royal jelly with fresh honeycomb" },
];

const upcomingEvents = [
  { date: "20 September 2026", title: "Late Bloom Honey Tasting" },
  { date: "4 October 2026", title: "Beekeeping for Beginners Workshop" },
  { date: "18 October 2026", title: "Autumn Farm Open Day" },
];

const shippingInfo = [
  {
    title: "Croatia",
    details: "Free shipping on orders over 50 EUR. Standard delivery: 2-3 business days.",
  },
  {
    title: "European Union",
    details: "Flat rate shipping. Delivery: 5-10 business days. Free shipping on orders over 100 EUR.",
  },
  {
    title: "Packaging",
    details: "All orders are carefully packed with eco-friendly materials to ensure your honey arrives safely.",
  },
];

export default function ContactPage() {
  return (
    <div>
      {/* Hero */}
      <section className="honeycomb-bg bg-honey-cream-dark py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold tracking-tight text-honey-brown sm:text-5xl">
            Get in Touch
          </h1>
          <p className="mt-4 text-lg text-honey-brown-light/90">
            Have a question about our products? Want to book a farm tour?
            We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Contact Form */}
            <div>
              <h2 className="font-display text-2xl font-bold text-honey-brown">
                Send Us a Message
              </h2>
              <p className="mt-2 text-honey-brown-light/80">
                Fill out the form below and we&apos;ll get back to you within 24 hours.
              </p>
              <div className="mt-8">
                <Suspense fallback={null}>
                  <ContactForm />
                </Suspense>
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="font-display text-2xl font-bold text-honey-brown">
                Contact Information
              </h2>
              <p className="mt-2 text-honey-brown-light/80">
                Prefer to reach out directly? Here&apos;s how you can find us.
              </p>
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {contactInfo.map((item) => (
                  <div key={item.title} className="rounded-2xl border border-honey-brown/10 bg-white p-6">
                    <div className="flex items-start gap-4">
                      <div className="clip-hex flex h-10 w-10 shrink-0 items-center justify-center bg-honey-indigo/10">
                        <item.icon className="h-5 w-5 text-honey-indigo" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-honey-brown">{item.title}</h3>
                        <div className="mt-1 space-y-1">
                          {item.details.map((detail, index) => (
                            <p key={index} className="text-sm text-honey-brown-light/80">
                              {detail}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-honey-brown">Find Us</h2>
          <p className="mt-2 text-honey-brown-light/80">
            Honey Heaven Farm, Countryside Road 42, 52440 Poreč, Istria, Croatia.
          </p>
          <div className="mt-6 overflow-hidden rounded-2xl border border-honey-brown/10">
            <iframe
              title="Map showing the Honey Heaven farm near Poreč, Istria"
              src="https://www.openstreetmap.org/export/embed.html?bbox=13.55%2C45.20%2C13.64%2C45.25&layer=mapnik&marker=45.2269%2C13.5958"
              className="h-80 w-full sm:h-96"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Community & social */}
      <section className="honeycomb-bg bg-honey-cream-dark py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <div className="flex items-center gap-3">
                <div className="clip-hex flex h-10 w-10 items-center justify-center bg-honey-indigo/10">
                  <Instagram className="h-5 w-5 text-honey-indigo" aria-hidden="true" />
                </div>
                <h2 className="font-display text-2xl font-bold text-honey-brown">
                  Follow Along
                </h2>
              </div>
              <p className="mt-2 text-honey-brown-light/80">
                We post from the apiary most weeks —{" "}
                <Link
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-honey-indigo hover:underline"
                >
                  @honeyheavenhr
                </Link>{" "}
                on Instagram. A few of our own favorites, below.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-2">
                {galleryPhotos.map((photo) => (
                  <Reveal key={photo.src} className="relative aspect-square overflow-hidden rounded-lg">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="150px"
                      className="object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </Reveal>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3">
                <div className="clip-hex flex h-10 w-10 items-center justify-center bg-honey-indigo/10">
                  <CalendarDays className="h-5 w-5 text-honey-indigo" aria-hidden="true" />
                </div>
                <h2 className="font-display text-2xl font-bold text-honey-brown">
                  Upcoming Events
                </h2>
              </div>
              <ul className="mt-6 flex flex-col gap-4">
                {upcomingEvents.map((event) => (
                  <li key={event.title}>
                    <div className="flex items-center justify-between gap-4 rounded-2xl border border-honey-brown/10 bg-white p-4">
                      <span className="font-medium text-honey-brown">{event.title}</span>
                      <span className="batch-stamp shrink-0 text-sm text-honey-brown-light/85">
                        {event.date}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
              <Link
                href="/learn-and-visit"
                className="mt-6 inline-block text-sm font-semibold text-honey-indigo hover:underline"
              >
                See all tours &amp; workshops →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Shipping Info */}
      <section id="shipping" className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="clip-hex flex h-12 w-12 items-center justify-center bg-honey-indigo/10">
              <Truck className="h-6 w-6 text-honey-indigo" aria-hidden="true" />
            </div>
            <h2 className="font-display text-2xl font-bold text-honey-brown">
              Shipping Information
            </h2>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {shippingInfo.map((info) => (
              <div key={info.title} className="rounded-2xl border border-honey-brown/10 bg-white p-6">
                <h3 className="font-display text-lg font-semibold text-honey-brown">
                  {info.title}
                </h3>
                <p className="mt-2 text-sm text-honey-brown-light/80">{info.details}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <NewsletterSignup />

      {/* FAQ */}
      <section id="faq" className="py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Frequently Asked Questions" align="center" className="mx-auto" />
          <div className="mt-8">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left font-medium text-honey-brown">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-honey-brown-light/90">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </div>
  );
}
