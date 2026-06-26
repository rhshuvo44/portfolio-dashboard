"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { TagInput } from "@/components/shared/tag-input";
import { ImageUpload } from "@/components/shared/image-upload";
import { projectSchema, ProjectFormSchema } from "@/lib/validations/project.schema";
import { PROJECT_CATEGORIES } from "@/constants";
import { Project } from "@/types/project";

interface ProjectFormProps {
  defaultValues?: Project;
  onSubmit: (values: ProjectFormSchema & { thumbnailFile?: File | null }) => void;
  isSubmitting?: boolean;
  onCancel: () => void;
}

export function ProjectForm({
  defaultValues,
  onSubmit,
  isSubmitting,
  onCancel,
}: ProjectFormProps) {
  const form = useForm<ProjectFormSchema>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      title: defaultValues?.title ?? "",
      description: defaultValues?.description ?? "",
      technologies: defaultValues?.technologies ?? [],
      category: (defaultValues?.category as ProjectFormSchema["category"]) ?? "Full Stack",
      githubUrl: defaultValues?.githubUrl ?? "",
      liveUrl: defaultValues?.liveUrl ?? "",
      featured: defaultValues?.featured ?? false,
    },
  });

  const [thumbnailFile, setThumbnailFile] = React.useState<
    { file: File; preview: string } | undefined
  >(undefined);

  function handleSubmit(values: ProjectFormSchema) {
    onSubmit({ ...values, thumbnailFile: thumbnailFile?.file ?? null });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <div className="flex justify-center">
          <ImageUpload
            value={thumbnailFile?.preview ?? defaultValues?.thumbnail}
            onChange={(file, preview) =>
              setThumbnailFile(file ? { file, preview: preview! } : undefined)
            }
            shape="wide"
            hint="Project thumbnail - PNG, JPG or WEBP (max 5MB)"
          />
        </div>

        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="e.g. E-Commerce Platform" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea placeholder="Briefly describe the project..." rows={3} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="technologies"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Technologies</FormLabel>
              <FormControl>
                <TagInput
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="e.g. React, Node.js..."
                />
              </FormControl>
              <FormDescription>Press Enter or comma after each technology.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Category</FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {PROJECT_CATEGORIES.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="featured"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Featured Project</FormLabel>
                <FormControl>
                  <div className="flex h-9 items-center">
                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                  </div>
                </FormControl>
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="githubUrl"
            render={({ field }) => (
              <FormItem>
                <FormLabel>GitHub URL</FormLabel>
                <FormControl>
                  <Input placeholder="https://github.com/..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="liveUrl"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Live URL</FormLabel>
                <FormControl>
                  <Input placeholder="https://example.com" {...field} />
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
            {defaultValues ? "Save changes" : "Add project"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
