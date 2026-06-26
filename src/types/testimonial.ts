export interface Testimonial {
  id: string;
  clientName: string;
  designation: string;
  company: string;
  review: string;
  rating: number;
  image: string;
  order: number;
}

export type TestimonialFormValues = Omit<Testimonial, "id" | "order" | "image">;
