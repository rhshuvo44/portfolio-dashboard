import { z } from "zod";

export const websiteSettingsSchema = z.object({
  siteName: z.string().min(2, "Site name is required"),
  siteTagline: z.string().min(2, "Tagline is required"),
  siteUrl: z.string().min(1, "Site URL is required").url("Enter a valid URL"),
  maintenanceMode: z.boolean(),
});

export type WebsiteSettingsFormSchema = z.infer<typeof websiteSettingsSchema>;

export const seoSettingsSchema = z.object({
  metaTitle: z.string().min(2, "Meta title is required").max(70, "Keep under 70 characters"),
  metaDescription: z
    .string()
    .min(10, "Meta description is required")
    .max(160, "Keep under 160 characters"),
  metaKeywords: z.string().optional(),
  googleAnalyticsId: z.string().optional(),
  googleSiteVerification: z.string().optional(),
});

export type SeoSettingsFormSchema = z.infer<typeof seoSettingsSchema>;

export const socialSettingsSchema = z.object({
  github: z.union([z.string().url("Enter a valid URL"), z.literal("")]),
  linkedin: z.union([z.string().url("Enter a valid URL"), z.literal("")]),
  twitter: z.union([z.string().url("Enter a valid URL"), z.literal("")]),
  facebook: z.union([z.string().url("Enter a valid URL"), z.literal("")]),
  instagram: z.union([z.string().url("Enter a valid URL"), z.literal("")]),
  youtube: z.union([z.string().url("Enter a valid URL"), z.literal("")]),
});

export type SocialSettingsFormSchema = z.infer<typeof socialSettingsSchema>;
