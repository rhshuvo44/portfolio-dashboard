import { Profile } from "@/types/profile";
import { generateAvatarPlaceholder } from "../placeholder";

export const mockProfile: Profile = {
  id: "profile_1",
  name: "Alex Morgan",
  designation: "Full Stack Developer",
  bio:
    "Full Stack Developer specializing in building exceptional digital experiences. With a strong foundation in modern JavaScript frameworks and backend architecture, I focus on creating scalable, performant, and user-friendly applications from concept to deployment.",
  email: "hello@example.com",
  phone: "+1 555-0192",
  location: "San Francisco, CA",
  profileImage: generateAvatarPlaceholder("Alex Morgan", 300),
  resumeUrl: "",
  socialLinks: [
    { platform: "github", url: "https://github.com/yourcompany" },
    { platform: "linkedin", url: "https://linkedin.com/in/yourprofile" },
    { platform: "twitter", url: "https://twitter.com/yourhandle" },
    { platform: "facebook", url: "https://facebook.com/yourpage" },
  ],
  updatedAt: new Date().toISOString(),
};
