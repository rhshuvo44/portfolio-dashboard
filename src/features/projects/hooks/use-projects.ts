"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import * as projectsService from "@/services/projects.service";
import type { ProjectsListParams } from "@/services/projects.service";
import { ProjectFormValues } from "@/types/project";

const PROJECTS_KEY = "projects";

export function useProjects(params: ProjectsListParams) {
  return useQuery({
    queryKey: [PROJECTS_KEY, params],
    queryFn: () => projectsService.getProjects(params),
  });
}

export function useCreateProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (values: ProjectFormValues & { thumbnailFile?: File | null }) =>
      projectsService.createProject(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [PROJECTS_KEY] });
      toast.success("Project added successfully");
    },
    onError: (error) => {
      toast.error("Failed to add project", {
        description: error instanceof Error ? error.message : undefined,
      });
    },
  });
}

export function useUpdateProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      values,
    }: {
      id: string;
      values: Partial<ProjectFormValues> & { thumbnailFile?: File | null };
    }) => projectsService.updateProject(id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [PROJECTS_KEY] });
      toast.success("Project updated successfully");
    },
    onError: (error) => {
      toast.error("Failed to update project", {
        description: error instanceof Error ? error.message : undefined,
      });
    },
  });
}

export function useDeleteProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => projectsService.deleteProject(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [PROJECTS_KEY] });
      toast.success("Project deleted successfully");
    },
    onError: (error) => {
      toast.error("Failed to delete project", {
        description: error instanceof Error ? error.message : undefined,
      });
    },
  });
}
