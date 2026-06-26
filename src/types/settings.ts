export interface WebsiteSettings {
  siteName: string;
  siteTagline: string;
  siteUrl: string;
  faviconUrl: string;
  logoUrl: string;
  maintenanceMode: boolean;
}

export interface SeoSettings {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  ogImage: string;
  googleAnalyticsId?: string;
  googleSiteVerification?: string;
}

export interface SocialSettings {
  github: string;
  linkedin: string;
  twitter: string;
  facebook: string;
  instagram: string;
  youtube: string;
}

export type ThemeAccent = "blue" | "violet" | "emerald" | "rose" | "amber";

export interface ThemeSettings {
  defaultMode: "light" | "dark" | "system";
  accentColor: ThemeAccent;
  radius: number;
}

export interface AllSettings {
  website: WebsiteSettings;
  seo: SeoSettings;
  social: SocialSettings;
  theme: ThemeSettings;
}
