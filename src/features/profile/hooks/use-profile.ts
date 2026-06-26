"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import * as profileService from "@/services/profile.service";
import { ProfileFormValues } from "@/types/profile";

const KEY = "profile";

export function useProfile() {
  return useQuery({
    queryKey: [KEY],
    queryFn: () => profileService.getProfile(),
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (values: Partial<ProfileFormValues>) => profileService.updateProfile(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [KEY] });
      toast.success("Profile updated successfully");
    },
    onError: (error) => {
      toast.error("Failed to update profile", {
        description: error instanceof Error ? error.message : undefined,
      });
    },
  });
}

export function useUploadProfileImage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (file: File) => profileService.uploadProfileImage(file),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [KEY] });
      toast.success("Profile photo updated");
    },
    onError: (error) => {
      toast.error("Failed to upload photo", {
        description: error instanceof Error ? error.message : undefined,
      });
    },
  });
}

export function useUploadResume() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (file: File) => profileService.uploadResume(file),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [KEY] });
      toast.success("Resume uploaded successfully");
    },
    onError: (error) => {
      toast.error("Failed to upload resume", {
        description: error instanceof Error ? error.message : undefined,
      });
    },
  });
}
