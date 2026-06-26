import { mockDelay } from "../lib/mock-utils";
import { mockSettings } from "../lib/mock-data/settings";
import {
  AllSettings,
  WebsiteSettings,
  SeoSettings,
  SocialSettings,
  ThemeSettings,
} from "../types/settings";

/**
 * Settings service - MOCK IMPLEMENTATION.
 *
 * Real backend equivalents (suggested, not yet built):
 *   GET   /api/v1/settings
 *   PATCH /api/v1/settings/website
 *   PATCH /api/v1/settings/seo
 *   PATCH /api/v1/settings/social
 *   PATCH /api/v1/settings/theme
 */

let settingsState: AllSettings = { ...mockSettings };

export async function getSettings(): Promise<AllSettings> {
  await mockDelay();
  return settingsState;
}

export async function updateWebsiteSettings(values: Partial<WebsiteSettings>): Promise<AllSettings> {
  await mockDelay(600);
  settingsState = { ...settingsState, website: { ...settingsState.website, ...values } };
  return settingsState;
}

export async function updateSeoSettings(values: Partial<SeoSettings>): Promise<AllSettings> {
  await mockDelay(600);
  settingsState = { ...settingsState, seo: { ...settingsState.seo, ...values } };
  return settingsState;
}

export async function updateSocialSettings(values: Partial<SocialSettings>): Promise<AllSettings> {
  await mockDelay(600);
  settingsState = { ...settingsState, social: { ...settingsState.social, ...values } };
  return settingsState;
}

export async function updateThemeSettings(values: Partial<ThemeSettings>): Promise<AllSettings> {
  await mockDelay(600);
  settingsState = { ...settingsState, theme: { ...settingsState.theme, ...values } };
  return settingsState;
}
