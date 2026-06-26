"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import * as testimonialsService from "@/services/testimonials.service";
import { TestimonialFormValues } from "@/types/testimonial";

const KEY = "testimonials";

export function useTestimonials() {
  return useQuery({
    queryKey: [KEY],
    queryFn: () => testimonialsService.getTestimonials(),
  });
}

export function useCreateTestimonial() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (values: TestimonialFormValues & { imageFile?: File | null }) =>
      testimonialsService.createTestimonial(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [KEY] });
      toast.success("Testimonial added successfully");
    },
    onError: (error) => {
      toast.error("Failed to add testimonial", {
        description: error instanceof Error ? error.message : undefined,
      });
    },
  });
}

export function useUpdateTestimonial() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      values,
    }: {
      id: string;
      values: Partial<TestimonialFormValues> & { imageFile?: File | null };
    }) => testimonialsService.updateTestimonial(id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [KEY] });
      toast.success("Testimonial updated successfully");
    },
    onError: (error) => {
      toast.error("Failed to update testimonial", {
        description: error instanceof Error ? error.message : undefined,
      });
    },
  });
}

export function useDeleteTestimonial() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => testimonialsService.deleteTestimonial(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [KEY] });
      toast.success("Testimonial deleted successfully");
    },
    onError: (error) => {
      toast.error("Failed to delete testimonial", {
        description: error instanceof Error ? error.message : undefined,
      });
    },
  });
}
