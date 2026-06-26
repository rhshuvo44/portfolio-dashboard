import { SkillCategory } from "@/types/skill";
import { ThemeAccent } from "@/types/settings";

export const SKILL_CATEGORIES = [
  "Frontend",
  "Backend",
  "Database",
  "DevOps",
  "Design",
  "Tools",
  "Other",
] as const satisfies readonly SkillCategory[];

export const PROJECT_CATEGORIES = [
  "Full Stack",
  "Frontend",
  "Backend",
  "Mobile",
  "UI/UX",
] as const;

export const DEFAULT_PAGE_SIZE = 8;
export const PAGE_SIZE_OPTIONS = [5, 8, 10, 20, 50];

export const THEME_ACCENTS: { value: ThemeAccent; label: string; hex: string }[] = [
  { value: "blue", label: "Blue", hex: "#3b82f6" },
  { value: "violet", label: "Violet", hex: "#8b5cf6" },
  { value: "emerald", label: "Emerald", hex: "#10b981" },
  { value: "rose", label: "Rose", hex: "#f43f5e" },
  { value: "amber", label: "Amber", hex: "#f59e0b" },
];

export const APP_NAME = "Portfolio CMS";

export const STORAGE_KEYS = {
  AUTH_TOKEN: "portfolio_cms_auth_token",
  AUTH_USER: "portfolio_cms_auth_user",
} as const;
