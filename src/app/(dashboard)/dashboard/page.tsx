"use client";

import { motion } from "framer-motion";
import {
  Award,
  Briefcase,
  FolderKanban,
  Mail,
  Sparkles,
} from "lucide-react";

import { StatsCard } from "@/components/shared/stats-card";
import { StatsCardSkeleton } from "@/components/shared/loading-skeleton";
import { PortfolioGrowthChart } from "@/components/charts/portfolio-growth-chart";
import { SkillsOverviewChart } from "@/components/charts/skills-overview-chart";
import { VisitorsOverviewChart } from "@/components/charts/visitors-overview-chart";
import { useAuth } from "@/providers/auth-provider";
import {
  useDashboardStats,
  useGrowthData,
  useSkillsOverview,
  useVisitorsData,
} from "@/features/dashboard/hooks/use-dashboard";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 },
};

export default function DashboardPage() {
  const { user } = useAuth();
  const { data: stats, isLoading: statsLoading } = useDashboardStats();
  const { data: growthData, isLoading: growthLoading } = useGrowthData();
  const { data: skillsOverview, isLoading: skillsLoading } = useSkillsOverview();
  const { data: visitorsData, isLoading: visitorsLoading } = useVisitorsData();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Welcome back{user ? `, ${user.name.split(" ")[0]}` : ""} 👋
        </h1>
        <p className="text-sm text-muted-foreground">
          Here&apos;s what&apos;s happening with your portfolio today.
        </p>
      </div>

      {statsLoading || !stats ? (
        <StatsCardSkeleton count={5} />
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
        >
          <motion.div variants={itemVariants}>
            <StatsCard
              title="Total Projects"
              value={stats.totalProjects}
              icon={FolderKanban}
              trend={stats.projectsTrend}
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <StatsCard
              title="Total Skills"
              value={stats.totalSkills}
              icon={Sparkles}
              trend={stats.skillsTrend}
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <StatsCard
              title="Certifications"
              value={stats.totalCertifications}
              icon={Award}
              trend={stats.certificationsTrend}
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <StatsCard
              title="Messages"
              value={stats.totalMessages}
              icon={Mail}
              trend={stats.messagesTrend}
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <StatsCard
              title="Experience"
              value={`${stats.totalExperience} roles`}
              icon={Briefcase}
              trend={stats.experienceTrend}
            />
          </motion.div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {growthLoading || !growthData ? (
          <div className="h-96 animate-pulse rounded-xl border bg-muted/30" />
        ) : (
          <PortfolioGrowthChart data={growthData} />
        )}
        {skillsLoading || !skillsOverview ? (
          <div className="h-96 animate-pulse rounded-xl border bg-muted/30" />
        ) : (
          <SkillsOverviewChart data={skillsOverview} />
        )}
      </div>

      <div className="grid grid-cols-1 gap-4">
        {visitorsLoading || !visitorsData ? (
          <div className="h-96 animate-pulse rounded-xl border bg-muted/30" />
        ) : (
          <VisitorsOverviewChart data={visitorsData} />
        )}
      </div>
    </div>
  );
}
