import { z } from "zod";

export const socialLinkSchema = z.object({
  platform: z.string().min(1, "Platform is required"),
  url: z.string().min(1, "URL is required").url("Enter a valid URL"),
});

export const profileSchema = z.object({
  name: z.string().min(2, "Full name must be at least 2 characters"),
  designation: z.string().min(2, "Designation is required"),
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  phone: z.string().min(5, "Phone number is required"),
  location: z.string().min(2, "Location is required"),
  bio: z.string().min(10, "Bio should be at least 10 characters").max(1000, "Bio is too long"),
  socialLinks: z.array(socialLinkSchema),
});

export type ProfileFormSchema = z.infer<typeof profileSchema>;
