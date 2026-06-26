export interface DashboardStats {
  totalProjects: number;
  totalSkills: number;
  totalCertifications: number;
  totalMessages: number;
  totalExperience: number;
  unreadMessages: number;
  projectsTrend: number;
  skillsTrend: number;
  certificationsTrend: number;
  messagesTrend: number;
  experienceTrend: number;
}

export interface GrowthDataPoint {
  month: string;
  projects: number;
  blogs: number;
  testimonials: number;
}

export interface SkillsOverviewDataPoint {
  category: string;
  count: number;
  averagePercentage: number;
}

export interface VisitorsDataPoint {
  date: string;
  visitors: number;
  pageViews: number;
}
