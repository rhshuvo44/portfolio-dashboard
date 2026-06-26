import { z } from "zod";

export const experienceSchema = z.object({
  company: z.string().min(2, "Company name is required"),
  position: z.string().min(2, "Position is required"),
  duration: z.string().min(2, "Duration is required"),
  isCurrent: z.boolean(),
  description: z.string().min(10, "Description should be at least 10 characters"),
});

export type ExperienceFormSchema = z.infer<typeof experienceSchema>;
