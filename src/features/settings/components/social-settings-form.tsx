"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Save } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  socialSettingsSchema,
  SocialSettingsFormSchema,
} from "@/lib/validations/settings.schema";
import { SocialSettings } from "@/types/settings";

interface SocialSettingsFormProps {
  defaultValues: SocialSettings;
  onSubmit: (values: SocialSettingsFormSchema) => void;
  isSubmitting?: boolean;
}

const SOCIAL_FIELDS: { name: keyof SocialSettings; label: string; placeholder: string }[] = [
  { name: "github", label: "GitHub", placeholder: "https://github.com/username" },
  { name: "linkedin", label: "LinkedIn", placeholder: "https://linkedin.com/in/username" },
  { name: "twitter", label: "Twitter / X", placeholder: "https://x.com/username" },
  { name: "facebook", label: "Facebook", placeholder: "https://facebook.com/username" },
  { name: "instagram", label: "Instagram", placeholder: "https://instagram.com/username" },
  { name: "youtube", label: "YouTube", placeholder: "https://youtube.com/@channel" },
];

export function SocialSettingsForm({
  defaultValues,
  onSubmit,
  isSubmitting,
}: SocialSettingsFormProps) {
  const form = useForm<SocialSettingsFormSchema>({
    resolver: zodResolver(socialSettingsSchema),
    defaultValues,
  });

  React.useEffect(() => form.reset(defaultValues), [defaultValues, form]);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Social Settings</CardTitle>
            <CardDescription>Links to your social media profiles.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {SOCIAL_FIELDS.map(({ name, label, placeholder }) => (
              <FormField
                key={name}
                control={form.control}
                name={name}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{label}</FormLabel>
                    <FormControl>
                      <Input placeholder={placeholder} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ))}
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
