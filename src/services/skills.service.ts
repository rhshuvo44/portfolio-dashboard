// import { mockDelay, generateMockId, paginate, searchItems } from "@/lib/mock-utils";
// import { mockSkills } from "@/lib/mock-data/skills";
// import { Skill, SkillFormValues } from "@/types/skill";
// import { PaginationParams, PaginationMeta } from "@/types/common";

import { mockSkills } from "../lib/mock-data";
import { generateMockId, mockDelay, paginate, searchItems } from "../lib/mock-utils";
import { PaginationMeta, PaginationParams, Skill, SkillFormValues } from "../types";

/**
 * Skills service - MOCK IMPLEMENTATION.
 *
 * Real backend equivalents:
 *   GET    /api/v1/skills?page=&limit=&search=&category=
 *   GET    /api/v1/skills/:id
 *   POST   /api/v1/skills
 *   PATCH  /api/v1/skills/:id
 *   DELETE /api/v1/skills/:id
 */

let skillsState: Skill[] = [...mockSkills];

export interface SkillsListParams extends PaginationParams {
  category?: string;
}

export interface SkillsListResult {
  data: Skill[];
  pagination: PaginationMeta;
}

export async function getSkills(params: SkillsListParams = {}): Promise<SkillsListResult> {
  await mockDelay();
  const { page = 1, limit = 8, search = "", category } = params;

  let filtered = searchItems(skillsState, search, ["name", "category"]);
  if (category && category !== "all") {
    filtered = filtered.filter((s) => s.category === category);
  }
  filtered = [...filtered].sort((a, b) => a.order - b.order);

  const { data, total, totalPages } = paginate(filtered, page, limit);

  return {
    data,
    pagination: {
      total,
      page,
      limit,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    },
  };
}

export async function getSkillById(id: string): Promise<Skill> {
  await mockDelay(250);
  const skill = skillsState.find((s) => s.id === id);
  if (!skill) throw new Error("Skill not found");
  return skill;
}

export async function createSkill(values: SkillFormValues): Promise<Skill> {
  await mockDelay(600);
  const newSkill: Skill = {
    ...values,
    id: generateMockId("skill"),
    order: skillsState.length + 1,
    createdAt: new Date().toISOString(),
  };
  skillsState = [newSkill, ...skillsState];
  return newSkill;
}

export async function updateSkill(id: string, values: Partial<SkillFormValues>): Promise<Skill> {
  await mockDelay(600);
  const index = skillsState.findIndex((s) => s.id === id);
  if (index === -1) throw new Error("Skill not found");
  skillsState[index] = { ...skillsState[index], ...values };
  return skillsState[index];
}

export async function deleteSkill(id: string): Promise<void> {
  await mockDelay(500);
  skillsState = skillsState.filter((s) => s.id !== id);
}
