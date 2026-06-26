export interface Education {
  id: string;
  degree: string;
  institution: string;
  year: string;
  description?: string;
  order: number;
}

export type EducationFormValues = Omit<Education, "id" | "order">;
