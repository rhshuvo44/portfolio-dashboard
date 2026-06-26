// import { mockDelay, generateMockId } from "@/lib/mock-utils";
// import { generateThumbnailPlaceholder } from "@/lib/placeholder";
// import { mockCertifications } from "@/lib/mock-data/certifications";
// import { Certification, CertificationFormValues } from "@/types/certification";

import { mockCertifications } from "../lib/mock-data";
import { generateMockId, mockDelay } from "../lib/mock-utils";
import { generateThumbnailPlaceholder } from "../lib/placeholder";
import { Certification, CertificationFormValues } from "../types";

/**
 * Certifications service - MOCK IMPLEMENTATION.
 *
 * Real backend equivalents:
 *   GET    /api/v1/certifications
 *   POST   /api/v1/certifications     (multipart: certificateImage)
 *   PATCH  /api/v1/certifications/:id (multipart: certificateImage)
 *   DELETE /api/v1/certifications/:id
 */

let certificationsState: Certification[] = [...mockCertifications];

export async function getCertifications(): Promise<Certification[]> {
  await mockDelay();
  return [...certificationsState].sort((a, b) => a.order - b.order);
}

export async function createCertification(
  values: CertificationFormValues & { imageFile?: File | null }
): Promise<Certification> {
  await mockDelay(700);
  const { imageFile, ...rest } = values;
  const newItem: Certification = {
    ...rest,
    id: generateMockId("cert"),
    certificateImage: imageFile
      ? URL.createObjectURL(imageFile)
      : generateThumbnailPlaceholder(rest.title || generateMockId("certseed"), 500, 350, rest.title),
    order: certificationsState.length + 1,
  };
  certificationsState = [newItem, ...certificationsState];
  return newItem;
}

export async function updateCertification(
  id: string,
  values: Partial<CertificationFormValues> & { imageFile?: File | null }
): Promise<Certification> {
  await mockDelay(700);
  const index = certificationsState.findIndex((c) => c.id === id);
  if (index === -1) throw new Error("Certification not found");

  const { imageFile, ...rest } = values;
  certificationsState[index] = {
    ...certificationsState[index],
    ...rest,
    certificateImage: imageFile
      ? URL.createObjectURL(imageFile)
      : certificationsState[index].certificateImage,
  };
  return certificationsState[index];
}

export async function deleteCertification(id: string): Promise<void> {
  await mockDelay(500);
  certificationsState = certificationsState.filter((c) => c.id !== id);
}
