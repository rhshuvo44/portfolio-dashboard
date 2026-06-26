import { z } from "zod";

export const certificationSchema = z.object({
  title: z.string().min(2, "Title is required"),
  organization: z.string().min(2, "Organization is required"),
  date: z.string().min(1, "Date is required"),
  credentialUrl: z
    .union([z.string().url("Enter a valid URL"), z.literal("")])
    .optional(),
});

export type CertificationFormSchema = z.infer<typeof certificationSchema>;
