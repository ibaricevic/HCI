import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact/contact-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MapPin, Phone, Mail, Clock, Truck } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Honey Heaven. Questions about our products, farm tours, or wholesale inquiries - we'd love to hear from you.",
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
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-secondary/30 py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h1 className="font-serif text-4xl font-bold text-accent sm:text-5xl">
            Get in Touch
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Have a question about our products? Want to book a farm tour? 
            We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Contact Form */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-accent">
                Send Us a Message
              </h2>
              <p className="mt-2 text-muted-foreground">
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
              <h2 className="font-serif text-2xl font-bold text-accent">
                Contact Information
              </h2>
              <p className="mt-2 text-muted-foreground">
                Prefer to reach out directly? Here&apos;s how you can find us.
              </p>
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {contactInfo.map((item) => (
                  <Card key={item.title}>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                          <item.icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-accent">{item.title}</h3>
                          <div className="mt-1 space-y-1">
                            {item.details.map((detail, index) => (
                              <p key={index} className="text-sm text-muted-foreground">
                                {detail}
                              </p>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shipping Info */}
      <section id="shipping" className="bg-secondary/30 py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Truck className="h-6 w-6 text-primary" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-accent">
              Shipping Information
            </h2>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {shippingInfo.map((info) => (
              <Card key={info.title}>
                <CardHeader>
                  <CardTitle className="font-serif text-lg text-accent">
                    {info.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{info.details}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-12 lg:py-16">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <div className="text-center">
            <h2 className="font-serif text-2xl font-bold text-accent sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-muted-foreground">
              Find answers to common questions about our products and services.
            </p>
          </div>
          <div className="mt-8">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left font-medium text-accent">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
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
