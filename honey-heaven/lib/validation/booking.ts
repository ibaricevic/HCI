import { z } from "zod";

function isTodayOrFuture(value: string) {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date >= today;
}

export const bookingSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name"),
  email: z.string().trim().email("Enter a valid email address"),
  visitType: z.string().min(1, "Choose what you'd like to book"),
  date: z
    .string()
    .min(1, "Choose a date")
    .refine(isTodayOrFuture, "Choose today or a date in the future"),
  guests: z
    .string()
    .min(1, "Enter a number of guests")
    .refine((value) => /^\d+$/.test(value), "Enter a whole number")
    .refine((value) => Number(value) >= 1, "At least 1 guest")
    .refine((value) => Number(value) <= 20, "For groups over 20, please email us directly"),
  notes: z.string().trim().max(500, "Keep notes under 500 characters").optional(),
});

export type BookingFormValues = z.infer<typeof bookingSchema>;
