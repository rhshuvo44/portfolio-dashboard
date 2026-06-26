"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import * as skillsService from "@/services/skills.service";
import type { SkillsListParams } from "@/services/skills.service";
import { SkillFormValues } from "@/types/skill";

const SKILLS_KEY = "skills";

export function useSkills(params: SkillsListParams) {
  return useQuery({
    queryKey: [SKILLS_KEY, params],
    queryFn: () => skillsService.getSkills(params),
  });
}

export function useCreateSkill() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (values: SkillFormValues) => skillsService.createSkill(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [SKILLS_KEY] });
      toast.success("Skill added successfully");
    },
    onError: (error) => {
      toast.error("Failed to add skill", {
        description: error instanceof Error ? error.message : undefined,
      });
    },
  });
}

export function useUpdateSkill() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, values }: { id: string; values: Partial<SkillFormValues> }) =>
      skillsService.updateSkill(id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [SKILLS_KEY] });
      toast.success("Skill updated successfully");
    },
    onError: (error) => {
      toast.error("Failed to update skill", {
        description: error instanceof Error ? error.message : undefined,
      });
    },
  });
}

export function useDeleteSkill() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => skillsService.deleteSkill(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [SKILLS_KEY] });
      toast.success("Skill deleted successfully");
    },
    onError: (error) => {
      toast.error("Failed to delete skill", {
        description: error instanceof Error ? error.message : undefined,
      });
    },
  });
}
