import { z } from "zod";

export const checkoutSchema = z
  .object({
    name: z.string().trim().min(2, "Enter your full name"),
    email: z.string().trim().email("Enter a valid email address"),
    phone: z
      .string()
      .trim()
      .optional()
      .refine((value) => !value || /^[0-9+()\s-]{6,20}$/.test(value), {
        message: "Enter a valid phone number",
      }),
    deliveryMethod: z.enum(["pickup", "delivery"]),
    street: z.string().trim().optional(),
    city: z.string().trim().optional(),
    postalCode: z.string().trim().optional(),
    country: z.string().trim().optional(),
    paymentMethod: z.enum(["cash-on-delivery", "card-demo"]),
  })
  .superRefine((data, ctx) => {
    if (data.deliveryMethod !== "delivery") return;

    if (!data.street) {
      ctx.addIssue({
        code: "custom",
        path: ["street"],
        message: "Street address is required for delivery",
      });
    }
    if (!data.city) {
      ctx.addIssue({ code: "custom", path: ["city"], message: "City is required for delivery" });
    }
    if (!data.postalCode) {
      ctx.addIssue({
        code: "custom",
        path: ["postalCode"],
        message: "Postal code is required for delivery",
      });
    }
    if (!data.country) {
      ctx.addIssue({
        code: "custom",
        path: ["country"],
        message: "Country is required for delivery",
      });
    }
  });

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;
