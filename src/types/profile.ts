import { SocialLink } from "./common";

export interface Profile {
  id: string;
  name: string;
  designation: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  profileImage: string;
  resumeUrl: string;
  socialLinks: SocialLink[];
  updatedAt: string;
}

export type ProfileFormValues = Omit<
  Profile,
  "id" | "profileImage" | "resumeUrl" | "updatedAt"
>;
