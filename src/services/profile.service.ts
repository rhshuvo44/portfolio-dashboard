// import { mockDelay } from "@/lib/mock-utils";
// import { mockProfile } from "@/lib/mock-data/profile";
// import { Profile, ProfileFormValues } from "@/types/profile";

import { mockProfile } from "../lib/mock-data";
import { mockDelay } from "../lib/mock-utils";
import { Profile, ProfileFormValues } from "../types";

/**
 * Profile service - MOCK IMPLEMENTATION (singleton resource).
 *
 * Real backend equivalents:
 *   GET    /api/v1/profile
 *   PATCH  /api/v1/profile
 *   POST   /api/v1/profile/image   (multipart upload)
 *   POST   /api/v1/profile/resume  (multipart upload)
 *
 * Swap each function body for an `apiClient` call once the backend is live.
 */

let profileState: Profile = { ...mockProfile };

export async function getProfile(): Promise<Profile> {
  await mockDelay();
  return profileState;
}

export async function updateProfile(values: Partial<ProfileFormValues>): Promise<Profile> {
  await mockDelay(700);
  profileState = {
    ...profileState,
    ...values,
    updatedAt: new Date().toISOString(),
  };
  return profileState;
}

export async function uploadProfileImage(file: File): Promise<Profile> {
  await mockDelay(900);
  const localUrl = URL.createObjectURL(file);
  profileState = { ...profileState, profileImage: localUrl, updatedAt: new Date().toISOString() };
  return profileState;
}

export async function uploadResume(file: File): Promise<Profile> {
  await mockDelay(900);
  const localUrl = URL.createObjectURL(file);
  profileState = { ...profileState, resumeUrl: localUrl, updatedAt: new Date().toISOString() };
  return profileState;
}
