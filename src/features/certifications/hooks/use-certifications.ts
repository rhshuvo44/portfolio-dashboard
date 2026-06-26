"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import * as certificationsService from "@/services/certifications.service";
import { CertificationFormValues } from "@/types/certification";

const KEY = "certifications";

export function useCertifications() {
  return useQuery({
    queryKey: [KEY],
    queryFn: () => certificationsService.getCertifications(),
  });
}

export function useCreateCertification() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (values: CertificationFormValues & { imageFile?: File | null }) =>
      certificationsService.createCertification(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [KEY] });
      toast.success("Certification added successfully");
    },
    onError: (error) => {
      toast.error("Failed to add certification", {
        description: error instanceof Error ? error.message : undefined,
      });
    },
  });
}

export function useUpdateCertification() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      values,
    }: {
      id: string;
      values: Partial<CertificationFormValues> & { imageFile?: File | null };
    }) => certificationsService.updateCertification(id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [KEY] });
      toast.success("Certification updated successfully");
    },
    onError: (error) => {
      toast.error("Failed to update certification", {
        description: error instanceof Error ? error.message : undefined,
      });
    },
  });
}

export function useDeleteCertification() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => certificationsService.deleteCertification(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [KEY] });
      toast.success("Certification deleted successfully");
    },
    onError: (error) => {
      toast.error("Failed to delete certification", {
        description: error instanceof Error ? error.message : undefined,
      });
    },
  });
}
