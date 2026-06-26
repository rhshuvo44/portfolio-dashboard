// import { mockDelay } from "@/lib/mock-utils";
// import {
//   mockDashboardStats,
//   mockGrowthData,
//   mockSkillsOverview,
//   mockVisitorsData,
// } from "@/lib/mock-data/dashboard";
// import {
//   DashboardStats,
//   GrowthDataPoint,
//   SkillsOverviewDataPoint,
//   VisitorsDataPoint,
// } from "@/types/dashboard";

import { mockDashboardStats, mockGrowthData, mockSkillsOverview, mockVisitorsData } from "../lib/mock-data";
import { mockDelay } from "../lib/mock-utils";
import { DashboardStats, GrowthDataPoint, SkillsOverviewDataPoint, VisitorsDataPoint } from "../types";

/**
 * Dashboard service - MOCK IMPLEMENTATION.
 *
 * Real backend equivalents (suggested, not yet built):
 *   GET /api/v1/dashboard/stats
 *   GET /api/v1/dashboard/growth
 *   GET /api/v1/dashboard/skills-overview
 *   GET /api/v1/dashboard/visitors
 */

export async function getDashboardStats(): Promise<DashboardStats> {
  await mockDelay(400);
  return mockDashboardStats;
}

export async function getGrowthData(): Promise<GrowthDataPoint[]> {
  await mockDelay(400);
  return mockGrowthData;
}

export async function getSkillsOverview(): Promise<SkillsOverviewDataPoint[]> {
  await mockDelay(400);
  return mockSkillsOverview;
}

export async function getVisitorsData(): Promise<VisitorsDataPoint[]> {
  await mockDelay(400);
  return mockVisitorsData;
}
