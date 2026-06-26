import { z } from "zod";
import { SKILL_CATEGORIES } from "@/constants";

export const skillSchema = z.object({
  name: z.string().min(2, "Skill name must be at least 2 characters"),
  icon: z.string().min(1, "Icon identifier is required"),
  category: z.enum(SKILL_CATEGORIES, {
    message: "Please select a category",
  }),
  percentage: z
    .number({ message: "Percentage must be a number" })
    .min(0, "Percentage cannot be below 0")
    .max(100, "Percentage cannot exceed 100"),
});

export type SkillFormSchema = z.infer<typeof skillSchema>;
