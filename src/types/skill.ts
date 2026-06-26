export type SkillCategory =
  | "Frontend"
  | "Backend"
  | "Database"
  | "DevOps"
  | "Design"
  | "Tools"
  | "Other";

export interface Skill {
  id: string;
  name: string;
  icon: string;
  category: SkillCategory;
  percentage: number;
  order: number;
  createdAt: string;
}

export type SkillFormValues = Omit<Skill, "id" | "createdAt" | "order">;
