"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import * as experienceService from "@/services/experience.service";
import { ExperienceFormValues } from "@/types/experience";

const KEY = "experience";

export function useExperienceList() {
  return useQuery({
    queryKey: [KEY],
    queryFn: () => experienceService.getExperienceList(),
  });
}

export function useCreateExperience() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (values: ExperienceFormValues) => experienceService.createExperience(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [KEY] });
      toast.success("Experience added successfully");
    },
    onError: (error) => {
      toast.error("Failed to add experience", {
        description: error instanceof Error ? error.message : undefined,
      });
    },
  });
}

export function useUpdateExperience() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, values }: { id: string; values: Partial<ExperienceFormValues> }) =>
      experienceService.updateExperience(id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [KEY] });
      toast.success("Experience updated successfully");
    },
    onError: (error) => {
      toast.error("Failed to update experience", {
        description: error instanceof Error ? error.message : undefined,
      });
    },
  });
}

export function useDeleteExperience() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => experienceService.deleteExperience(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [KEY] });
      toast.success("Experience deleted successfully");
    },
    onError: (error) => {
      toast.error("Failed to delete experience", {
        description: error instanceof Error ? error.message : undefined,
      });
    },
  });
}
