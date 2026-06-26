import { z } from "zod";

export const testimonialSchema = z.object({
  clientName: z.string().min(2, "Client name is required"),
  designation: z.string().min(1, "Designation is required"),
  company: z.string().min(1, "Company is required"),
  review: z.string().min(10, "Review should be at least 10 characters"),
  rating: z
    .number({ message: "Rating must be a number" })
    .min(1, "Minimum rating is 1")
    .max(5, "Maximum rating is 5"),
});

export type TestimonialFormSchema = z.infer<typeof testimonialSchema>;
