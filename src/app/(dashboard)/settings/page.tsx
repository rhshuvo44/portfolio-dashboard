"use client";

import { Globe, Palette, Search, Share2 } from "lucide-react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { useSettings, useUpdateSeoSettings, useUpdateSocialSettings, useUpdateThemeSettings, useUpdateWebsiteSettings } from "@/features/settings/hooks/use-settings";
import { WebsiteSettingsForm } from "@/features/settings/components/website-settings-form";
import { SeoSettingsForm } from "@/features/settings/components/seo-settings-form";
import { SocialSettingsForm } from "@/features/settings/components/social-settings-form";
import { ThemeSettingsForm } from "@/features/settings/components/theme-settings-form";

export default function SettingsPage() {
  const { data: settings, isLoading } = useSettings();
  const updateWebsite = useUpdateWebsiteSettings();
  const updateSeo = useUpdateSeoSettings();
  const updateSocial = useUpdateSocialSettings();
  const updateTheme = useUpdateThemeSettings();

  if (isLoading || !settings) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground">
          Configure your website, SEO, social links, and theme preferences.
        </p>
      </div>

      <Tabs defaultValue="website">
        <TabsList className="grid w-full grid-cols-2 sm:w-fit sm:grid-cols-4">
          <TabsTrigger value="website">
            <Globe className="size-4" />
            Website
          </TabsTrigger>
          <TabsTrigger value="seo">
            <Search className="size-4" />
            SEO
          </TabsTrigger>
          <TabsTrigger value="social">
            <Share2 className="size-4" />
            Social
          </TabsTrigger>
          <TabsTrigger value="theme">
            <Palette className="size-4" />
            Theme
          </TabsTrigger>
        </TabsList>

        <TabsContent value="website" className="mt-6">
          <WebsiteSettingsForm
            defaultValues={settings.website}
            onSubmit={(values) => updateWebsite.mutate(values)}
            isSubmitting={updateWebsite.isPending}
          />
        </TabsContent>

        <TabsContent value="seo" className="mt-6">
          <SeoSettingsForm
            defaultValues={settings.seo}
            onSubmit={(values) => updateSeo.mutate(values)}
            isSubmitting={updateSeo.isPending}
          />
        </TabsContent>

        <TabsContent value="social" className="mt-6">
          <SocialSettingsForm
            defaultValues={settings.social}
            onSubmit={(values) => updateSocial.mutate(values)}
            isSubmitting={updateSocial.isPending}
          />
        </TabsContent>

        <TabsContent value="theme" className="mt-6">
          <ThemeSettingsForm
            defaultValues={settings.theme}
            onSubmit={(values) => updateTheme.mutate(values)}
            isSubmitting={updateTheme.isPending}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
