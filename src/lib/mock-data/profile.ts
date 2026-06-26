import { Profile } from "@/types/profile";
import { generateAvatarPlaceholder } from "../placeholder";

export const mockProfile: Profile = {
  id: "profile_1",
  name: "Ripon Hossain Shuvo",
  designation: "Full Stack Web Developer",
  bio:
    "Full Stack Web Developer specializing in building exceptional digital experiences. With a strong foundation in modern JavaScript frameworks and backend architecture, I focus on creating scalable, performant, and user-friendly applications from concept to deployment.",
  email: "rhshuvo44@gmail.com",
  phone: "+880 1777-361861",
  location: "Dhaka, Bangladesh",
  profileImage: generateAvatarPlaceholder("Ripon Hossain Shuvo", 300),
  resumeUrl: "",
  socialLinks: [
    { platform: "github", url: "https://github.com/rhshuvo44" },
    { platform: "linkedin", url: "https://linkedin.com/in/rhshuvo44" },
    { platform: "twitter", url: "https://twitter.com/rhshuvo44" },
    { platform: "facebook", url: "https://facebook.com/rhshuvo4" },
  ],
  updatedAt: new Date().toISOString(),
};
