import { z } from "zod";

export const contactSubjects = [
  { value: "general", label: "General Inquiry" },
  { value: "order", label: "Order Question" },
  { value: "tour", label: "Farm Tour Booking" },
  { value: "workshop", label: "Workshop Booking" },
  { value: "wholesale", label: "Wholesale Inquiry" },
  { value: "other", label: "Other" },
] as const;

const subjectValues = contactSubjects.map((s) => s.value) as [string, ...string[]];

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name"),
  email: z.string().trim().email("Enter a valid email address"),
  subject: z.enum(subjectValues),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters)"),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
