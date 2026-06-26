"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import * as educationService from "@/services/education.service";
import { EducationFormValues } from "@/types/education";

const KEY = "education";

export function useEducationList() {
  return useQuery({
    queryKey: [KEY],
    queryFn: () => educationService.getEducationList(),
  });
}

export function useCreateEducation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (values: EducationFormValues) => educationService.createEducation(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [KEY] });
      toast.success("Education added successfully");
    },
    onError: (error) => {
      toast.error("Failed to add education", {
        description: error instanceof Error ? error.message : undefined,
      });
    },
  });
}

export function useUpdateEducation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, values }: { id: string; values: Partial<EducationFormValues> }) =>
      educationService.updateEducation(id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [KEY] });
      toast.success("Education updated successfully");
    },
    onError: (error) => {
      toast.error("Failed to update education", {
        description: error instanceof Error ? error.message : undefined,
      });
    },
  });
}

export function useDeleteEducation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => educationService.deleteEducation(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [KEY] });
      toast.success("Education deleted successfully");
    },
    onError: (error) => {
      toast.error("Failed to delete education", {
        description: error instanceof Error ? error.message : undefined,
      });
    },
  });
}
