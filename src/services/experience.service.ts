// import { mockDelay, generateMockId } from "@/lib/mock-utils";
// import { mockExperience } from "@/lib/mock-data/experience";
// import { Experience, ExperienceFormValues } from "@/types/experience";

import { mockExperience } from "../lib/mock-data";
import { generateMockId, mockDelay } from "../lib/mock-utils";
import { Experience, ExperienceFormValues } from "../types";

/**
 * Experience service - MOCK IMPLEMENTATION.
 *
 * Real backend equivalents:
 *   GET    /api/v1/experience
 *   POST   /api/v1/experience
 *   PATCH  /api/v1/experience/:id
 *   DELETE /api/v1/experience/:id
 */

let experienceState: Experience[] = [...mockExperience];

export async function getExperienceList(): Promise<Experience[]> {
  await mockDelay();
  return [...experienceState].sort((a, b) => a.order - b.order);
}

export async function createExperience(values: ExperienceFormValues): Promise<Experience> {
  await mockDelay(600);
  const newItem: Experience = {
    ...values,
    id: generateMockId("exp"),
    order: experienceState.length + 1,
  };
  experienceState = [newItem, ...experienceState];
  return newItem;
}

export async function updateExperience(
  id: string,
  values: Partial<ExperienceFormValues>
): Promise<Experience> {
  await mockDelay(600);
  const index = experienceState.findIndex((e) => e.id === id);
  if (index === -1) throw new Error("Experience entry not found");
  experienceState[index] = { ...experienceState[index], ...values };
  return experienceState[index];
}

export async function deleteExperience(id: string): Promise<void> {
  await mockDelay(500);
  experienceState = experienceState.filter((e) => e.id !== id);
}
