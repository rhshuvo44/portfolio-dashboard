import { z } from "zod";
import { PROJECT_CATEGORIES } from "@/constants";

export const projectSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters"),
  description: z.string().min(10, "Description should be at least 10 characters"),
  technologies: z.array(z.string()).min(1, "Add at least one technology"),
  category: z.enum(PROJECT_CATEGORIES, {
    message: "Please select a category",
  }),
  githubUrl: z
    .union([z.string().url("Enter a valid URL"), z.literal("")])
    .optional(),
  liveUrl: z
    .union([z.string().url("Enter a valid URL"), z.literal("")])
    .optional(),
  featured: z.boolean(),
});

export type ProjectFormSchema = z.infer<typeof projectSchema>;
