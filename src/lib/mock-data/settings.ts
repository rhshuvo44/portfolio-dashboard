import { AllSettings } from "@/types/settings";

export const mockSettings: AllSettings = {
  website: {
    siteName: "My Portfolio",
    siteTagline: "Full Stack Developer",
    siteUrl: "https://yourdomain.com",
    faviconUrl: "",
    logoUrl: "",
    maintenanceMode: false,
  },
  seo: {
    metaTitle: "Alex Morgan | Full Stack Developer",
    metaDescription:
      "Portfolio of Alex Morgan, a Full Stack Developer specializing in Next.js, Node.js, and MongoDB.",
    metaKeywords: "full stack developer, react, next.js, node.js, portfolio",
    ogImage: "",
    googleAnalyticsId: "",
    googleSiteVerification: "",
  },
  social: {
    github: "https://github.com/yourcompany",
    linkedin: "https://linkedin.com/in/yourprofile",
    twitter: "https://twitter.com/yourhandle",
    facebook: "https://facebook.com/yourpage",
    instagram: "",
    youtube: "",
  },
  theme: {
    defaultMode: "system",
    accentColor: "blue",
    radius: 0.65,
  },
};
