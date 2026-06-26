"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import * as settingsService from "@/services/settings.service";
import {
  WebsiteSettings,
  SeoSettings,
  SocialSettings,
  ThemeSettings,
} from "@/types/settings";

const KEY = "settings";

export function useSettings() {
  return useQuery({
    queryKey: [KEY],
    queryFn: () => settingsService.getSettings(),
  });
}

function useSettingsMutation<T>(
  mutationFn: (values: Partial<T>) => Promise<unknown>,
  successMessage: string
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [KEY] });
      toast.success(successMessage);
    },
    onError: (error) => {
      toast.error("Failed to save settings", {
        description: error instanceof Error ? error.message : undefined,
      });
    },
  });
}

export function useUpdateWebsiteSettings() {
  return useSettingsMutation<WebsiteSettings>(
    settingsService.updateWebsiteSettings,
    "Website settings saved"
  );
}

export function useUpdateSeoSettings() {
  return useSettingsMutation<SeoSettings>(
    settingsService.updateSeoSettings,
    "SEO settings saved"
  );
}

export function useUpdateSocialSettings() {
  return useSettingsMutation<SocialSettings>(
    settingsService.updateSocialSettings,
    "Social settings saved"
  );
}

export function useUpdateThemeSettings() {
  return useSettingsMutation<ThemeSettings>(
    settingsService.updateThemeSettings,
    "Theme settings saved"
  );
}
