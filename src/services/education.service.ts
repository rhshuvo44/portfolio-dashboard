// import { mockDelay, generateMockId } from "@/lib/mock-utils";
// import { mockEducation } from "@/lib/mock-data/education";
// import { Education, EducationFormValues } from "@/types/education";

import { mockEducation } from "../lib/mock-data";
import { generateMockId, mockDelay } from "../lib/mock-utils";
import { Education, EducationFormValues } from "../types";

/**
 * Education service - MOCK IMPLEMENTATION.
 *
 * Real backend equivalents:
 *   GET    /api/v1/education
 *   POST   /api/v1/education
 *   PATCH  /api/v1/education/:id
 *   DELETE /api/v1/education/:id
 */

let educationState: Education[] = [...mockEducation];

export async function getEducationList(): Promise<Education[]> {
  await mockDelay();
  return [...educationState].sort((a, b) => a.order - b.order);
}

export async function createEducation(values: EducationFormValues): Promise<Education> {
  await mockDelay(600);
  const newItem: Education = {
    ...values,
    id: generateMockId("edu"),
    order: educationState.length + 1,
  };
  educationState = [newItem, ...educationState];
  return newItem;
}

export async function updateEducation(
  id: string,
  values: Partial<EducationFormValues>
): Promise<Education> {
  await mockDelay(600);
  const index = educationState.findIndex((e) => e.id === id);
  if (index === -1) throw new Error("Education entry not found");
  educationState[index] = { ...educationState[index], ...values };
  return educationState[index];
}

export async function deleteEducation(id: string): Promise<void> {
  await mockDelay(500);
  educationState = educationState.filter((e) => e.id !== id);
}
