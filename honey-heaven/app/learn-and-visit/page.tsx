import type { Metadata } from "next";
import { Clock, Euro, CalendarDays, Users, Wand2, Coffee, Baby } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import BookingForm from "@/components/learn-and-visit/BookingForm";
import { workshops } from "@/lib/data/workshops";
import type { LucideIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Learn & Visit — Farm Tours & Beekeeping Workshops",
  description:
    "Book a farm tour, beekeeping workshop or honey tasting at Honey Heaven in Istria, Croatia — plus everything you need to know before you visit.",
};

const WORKSHOP_ICONS: Record<string, LucideIcon> = {
  "farm-apiary-tour": Users,
  "beekeeping-for-beginners": Wand2,
  "honey-tasting-experience": Coffee,
  "kids-bee-discovery-day": Baby,
};

const faqs = [
  {
    question: "Is it safe to visit if I'm afraid of bees?",
    answer:
      "Yes. Full protective suits are provided for any activity that involves opening a hive, and our guided tours keep a comfortable distance unless you want to get closer. Most visitors are surprised how calm the bees are when handled correctly.",
  },
  {
    question: "Can children come along?",
    answer:
      "Absolutely — our Kids' Bee Discovery Day is built for families, and children are welcome on the general farm tour too, with adult supervision near the hives.",
  },
  {
    question: "What should I wear?",
    answer:
      "Light-colored, closed-toe shoes and clothing you don't mind getting a little dusty. We provide protective suits over your clothes for any hive-opening activity.",
  },
  {
    question: "I have a bee allergy — can I still visit?",
    answer:
      "Please let us know in the notes field when booking. We can arrange a visit that keeps a safe distance from open hives, or suggest the best time of year to minimize risk.",
  },
  {
    question: "Is there parking on site?",
    answer:
      "Yes, free parking is available right next to the farm entrance for cars and small groups arriving by minibus.",
  },
  {
    question: "What's your cancellation policy?",
    answer:
      "Free cancellation or rescheduling up to 48 hours before your visit — just reply to your confirmation email or contact us directly.",
  },
];

export default function LearnAndVisitPage() {
  return (
    <div>
      {/* Hero */}
      <section className="honeycomb-bg bg-honey-cream-dark py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold tracking-tight text-honey-brown sm:text-5xl">
            Come see the hives for yourself
          </h1>
          <p className="mt-4 text-lg text-honey-brown-light/90">
            Farm tours, beekeeping workshops and honey tastings at our apiary
            in Istria — for individuals, families and small groups.
          </p>
        </div>
      </section>

      {/* Workshops / courses */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          title="Tours & workshops"
          description="Every experience is led by a member of the family, in small groups."
        />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {workshops.map((workshop, index) => {
            const Icon = WORKSHOP_ICONS[workshop.id] ?? Users;
            return (
              <Reveal key={workshop.id} delay={index * 80}>
                <div className="flex h-full flex-col gap-4 rounded-2xl border border-honey-brown/10 bg-white p-6 transition-shadow hover:shadow-md">
                  <div className="clip-hex flex h-12 w-12 items-center justify-center bg-honey-amber/20">
                    <Icon className="h-6 w-6 text-honey-brown" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-honey-brown">
                      {workshop.title}
                    </h3>
                    <p className="mt-2 text-sm text-honey-brown-light/90">
                      {workshop.description}
                    </p>
                  </div>
                  <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 border-t border-honey-brown/10 pt-4 text-xs text-honey-brown-light/85">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {workshop.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Euro className="h-3.5 w-3.5" aria-hidden="true" />
                      {workshop.price}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                      {workshop.schedule}
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Booking form */}
      <section className="honeycomb-bg bg-honey-cream-dark py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Book Your Visit"
            description="Tell us when you'd like to come — we'll confirm by email within 24 hours. This is a request, not an instant booking; no payment is taken here."
          />
          <div className="mt-8 rounded-2xl bg-white p-6 sm:p-8">
            <BookingForm />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          title="Visiting FAQ"
          align="center"
          className="mx-auto"
        />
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
      </section>
    </div>
  );
}
