"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { ImageUpload } from "@/components/shared/image-upload";
import {
  certificationSchema,
  CertificationFormSchema,
} from "@/lib/validations/certification.schema";
import { Certification } from "@/types/certification";

interface CertificationFormProps {
  defaultValues?: Certification;
  onSubmit: (values: CertificationFormSchema & { imageFile?: File | null }) => void;
  isSubmitting?: boolean;
  onCancel: () => void;
}

export function CertificationForm({
  defaultValues,
  onSubmit,
  isSubmitting,
  onCancel,
}: CertificationFormProps) {
  const form = useForm<CertificationFormSchema>({
    resolver: zodResolver(certificationSchema),
    defaultValues: {
      title: defaultValues?.title ?? "",
      organization: defaultValues?.organization ?? "",
      date: defaultValues?.date ?? "",
      credentialUrl: defaultValues?.credentialUrl ?? "",
    },
  });

  const [image, setImage] = React.useState<{ file: File; preview: string } | undefined>(
    undefined
  );

  function handleSubmit(values: CertificationFormSchema) {
    onSubmit({ ...values, imageFile: image?.file ?? null });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <div className="flex justify-center">
          <ImageUpload
            value={image?.preview ?? defaultValues?.certificateImage}
            onChange={(file, preview) => setImage(file ? { file, preview: preview! } : undefined)}
            shape="wide"
            hint="Certificate image - PNG, JPG or WEBP (max 5MB)"
          />
        </div>

        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Certificate Title</FormLabel>
              <FormControl>
                <Input placeholder="e.g. AWS Certified Developer" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="organization"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Organization</FormLabel>
              <FormControl>
                <Input placeholder="e.g. Amazon Web Services" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Date Issued</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="credentialUrl"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Credential URL</FormLabel>
                <FormControl>
                  <Input placeholder="https://..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="size-4 animate-spin" />}
            {defaultValues ? "Save changes" : "Add certification"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
