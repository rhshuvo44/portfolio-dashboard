"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { ImageUpload } from "@/components/shared/image-upload";
import { StarRatingInput } from "@/components/shared/star-rating";
import { testimonialSchema, TestimonialFormSchema } from "@/lib/validations/testimonial.schema";
import { Testimonial } from "@/types/testimonial";

interface TestimonialFormProps {
  defaultValues?: Testimonial;
  onSubmit: (values: TestimonialFormSchema & { imageFile?: File | null }) => void;
  isSubmitting?: boolean;
  onCancel: () => void;
}

export function TestimonialForm({
  defaultValues,
  onSubmit,
  isSubmitting,
  onCancel,
}: TestimonialFormProps) {
  const form = useForm<TestimonialFormSchema>({
    resolver: zodResolver(testimonialSchema),
    defaultValues: {
      clientName: defaultValues?.clientName ?? "",
      designation: defaultValues?.designation ?? "",
      company: defaultValues?.company ?? "",
      review: defaultValues?.review ?? "",
      rating: defaultValues?.rating ?? 5,
    },
  });

  const [image, setImage] = React.useState<{ file: File; preview: string } | undefined>(
    undefined
  );

  function handleSubmit(values: TestimonialFormSchema) {
    onSubmit({ ...values, imageFile: image?.file ?? null });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <div className="flex justify-center">
          <ImageUpload
            value={image?.preview ?? defaultValues?.image}
            onChange={(file, preview) => setImage(file ? { file, preview: preview! } : undefined)}
            shape="circle"
            hint="Client photo"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="clientName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Client Name</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. Sarah Johnson" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="designation"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Designation</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. Product Manager" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="company"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Company</FormLabel>
              <FormControl>
                <Input placeholder="e.g. BrightWave Inc." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="review"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Review</FormLabel>
              <FormControl>
                <Textarea placeholder="What did the client say?" rows={3} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="rating"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Rating</FormLabel>
              <FormControl>
                <StarRatingInput value={field.value} onChange={field.onChange} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="size-4 animate-spin" />}
            {defaultValues ? "Save changes" : "Add testimonial"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
