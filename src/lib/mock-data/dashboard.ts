import {
  DashboardStats,
  GrowthDataPoint,
  SkillsOverviewDataPoint,
  VisitorsDataPoint,
} from "@/types/dashboard";

export const mockDashboardStats: DashboardStats = {
  totalProjects: 7,
  totalSkills: 18,
  totalCertifications: 4,
  totalMessages: 7,
  totalExperience: 3,
  unreadMessages: 3,
  projectsTrend: 12.5,
  skillsTrend: 5.2,
  certificationsTrend: 0,
  messagesTrend: 22.4,
  experienceTrend: 0,
};

export const mockGrowthData: GrowthDataPoint[] = [
  { month: "Jan", projects: 2, blogs: 1, testimonials: 1 },
  { month: "Feb", projects: 2, blogs: 2, testimonials: 1 },
  { month: "Mar", projects: 3, blogs: 2, testimonials: 2 },
  { month: "Apr", projects: 4, blogs: 3, testimonials: 2 },
  { month: "May", projects: 5, blogs: 3, testimonials: 3 },
  { month: "Jun", projects: 7, blogs: 4, testimonials: 4 },
];

export const mockSkillsOverview: SkillsOverviewDataPoint[] = [
  { category: "Frontend", count: 5, averagePercentage: 91 },
  { category: "Backend", count: 3, averagePercentage: 88 },
  { category: "Database", count: 3, averagePercentage: 80 },
  { category: "DevOps", count: 3, averagePercentage: 72 },
  { category: "Tools", count: 3, averagePercentage: 86 },
  { category: "Design", count: 1, averagePercentage: 70 },
];

export const mockVisitorsData: VisitorsDataPoint[] = [
  { date: "Mon", visitors: 120, pageViews: 340 },
  { date: "Tue", visitors: 145, pageViews: 410 },
  { date: "Wed", visitors: 132, pageViews: 380 },
  { date: "Thu", visitors: 168, pageViews: 460 },
  { date: "Fri", visitors: 190, pageViews: 520 },
  { date: "Sat", visitors: 210, pageViews: 600 },
  { date: "Sun", visitors: 175, pageViews: 470 },
];
