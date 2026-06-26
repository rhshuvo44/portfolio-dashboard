// import { mockDelay, generateMockId } from "@/lib/mock-utils";
// import { generateAvatarPlaceholder } from "@/lib/placeholder";
// import { mockTestimonials } from "@/lib/mock-data/testimonials";
// import { Testimonial, TestimonialFormValues } from "@/types/testimonial";

import { mockTestimonials } from "../lib/mock-data";
import { generateMockId, mockDelay } from "../lib/mock-utils";
import { generateAvatarPlaceholder } from "../lib/placeholder";
import { Testimonial, TestimonialFormValues } from "../types";

/**
 * Testimonials service - MOCK IMPLEMENTATION.
 *
 * Real backend equivalents:
 *   GET    /api/v1/testimonials
 *   POST   /api/v1/testimonials     (multipart: image)
 *   PATCH  /api/v1/testimonials/:id (multipart: image)
 *   DELETE /api/v1/testimonials/:id
 */

let testimonialsState: Testimonial[] = [...mockTestimonials];

export async function getTestimonials(): Promise<Testimonial[]> {
  await mockDelay();
  return [...testimonialsState].sort((a, b) => a.order - b.order);
}

export async function createTestimonial(
  values: TestimonialFormValues & { imageFile?: File | null }
): Promise<Testimonial> {
  await mockDelay(700);
  const { imageFile, ...rest } = values;
  const newItem: Testimonial = {
    ...rest,
    id: generateMockId("test"),
    image: imageFile
      ? URL.createObjectURL(imageFile)
      : generateAvatarPlaceholder(rest.clientName || generateMockId("avatar"), 150),
    order: testimonialsState.length + 1,
  };
  testimonialsState = [newItem, ...testimonialsState];
  return newItem;
}

export async function updateTestimonial(
  id: string,
  values: Partial<TestimonialFormValues> & { imageFile?: File | null }
): Promise<Testimonial> {
  await mockDelay(700);
  const index = testimonialsState.findIndex((t) => t.id === id);
  if (index === -1) throw new Error("Testimonial not found");

  const { imageFile, ...rest } = values;
  testimonialsState[index] = {
    ...testimonialsState[index],
    ...rest,
    image: imageFile ? URL.createObjectURL(imageFile) : testimonialsState[index].image,
  };
  return testimonialsState[index];
}

export async function deleteTestimonial(id: string): Promise<void> {
  await mockDelay(500);
  testimonialsState = testimonialsState.filter((t) => t.id !== id);
}
