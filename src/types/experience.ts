export interface Experience {
  id: string;
  company: string;
  position: string;
  duration: string;
  isCurrent: boolean;
  description: string;
  order: number;
}

export type ExperienceFormValues = Omit<Experience, "id" | "order">;
