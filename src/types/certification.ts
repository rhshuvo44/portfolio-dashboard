export interface Certification {
  id: string;
  title: string;
  organization: string;
  certificateImage: string;
  date: string;
  credentialUrl?: string;
  order: number;
}

export type CertificationFormValues = Omit<
  Certification,
  "id" | "order" | "certificateImage"
>;
