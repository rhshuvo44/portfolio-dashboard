"use client";

import { useQuery } from "@tanstack/react-query";
import { dashboardService } from "@/services";

export function useDashboardStats() {
  return useQuery({
    queryKey: ["dashboard", "stats"],
    queryFn: () => dashboardService.getDashboardStats(),
  });
}

export function useGrowthData() {
  return useQuery({
    queryKey: ["dashboard", "growth"],
    queryFn: () => dashboardService.getGrowthData(),
  });
}

export function useSkillsOverview() {
  return useQuery({
    queryKey: ["dashboard", "skills-overview"],
    queryFn: () => dashboardService.getSkillsOverview(),
  });
}

export function useVisitorsData() {
  return useQuery({
    queryKey: ["dashboard", "visitors"],
    queryFn: () => dashboardService.getVisitorsData(),
  });
}
