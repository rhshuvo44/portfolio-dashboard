"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Save } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { seoSettingsSchema, SeoSettingsFormSchema } from "@/lib/validations/settings.schema";
import { SeoSettings } from "@/types/settings";

interface SeoSettingsFormProps {
  defaultValues: SeoSettings;
  onSubmit: (values: SeoSettingsFormSchema) => void;
  isSubmitting?: boolean;
}

export function SeoSettingsForm({ defaultValues, onSubmit, isSubmitting }: SeoSettingsFormProps) {
  const form = useForm<SeoSettingsFormSchema>({
    resolver: zodResolver(seoSettingsSchema),
    defaultValues,
  });

  React.useEffect(() => form.reset(defaultValues), [defaultValues, form]);

  const metaTitleLength = form.watch("metaTitle")?.length ?? 0;
  const metaDescLength = form.watch("metaDescription")?.length ?? 0;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>SEO Settings</CardTitle>
            <CardDescription>
              Control how your portfolio appears in search engines and social previews.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="metaTitle"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center justify-between">
                    <FormLabel>Meta Title</FormLabel>
                    <span className="text-xs text-muted-foreground">{metaTitleLength}/70</span>
                  </div>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="metaDescription"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center justify-between">
                    <FormLabel>Meta Description</FormLabel>
                    <span className="text-xs text-muted-foreground">{metaDescLength}/160</span>
                  </div>
                  <FormControl>
                    <Textarea rows={3} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="metaKeywords"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Meta Keywords</FormLabel>
                  <FormControl>
                    <Input placeholder="comma, separated, keywords" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="googleAnalyticsId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Google Analytics ID</FormLabel>
                    <FormControl>
                      <Input placeholder="G-XXXXXXXXXX" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="googleSiteVerification"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Google Site Verification</FormLabel>
                    <FormControl>
                      <Input placeholder="Verification code" {...field} />
                    </FormControl>
                    <FormDescription>Used for Google Search Console.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
            Save Changes
          </Button>
        </div>
      </form>
    </Form>
  );
}
