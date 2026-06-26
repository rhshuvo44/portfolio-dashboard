import { z } from "zod";

export const educationSchema = z.object({
  degree: z.string().min(2, "Degree is required"),
  institution: z.string().min(2, "Institution is required"),
  year: z.string().min(2, "Year range is required"),
  description: z.string().optional(),
});

export type EducationFormSchema = z.infer<typeof educationSchema>;
