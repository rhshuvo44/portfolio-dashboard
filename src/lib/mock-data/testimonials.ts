import { Testimonial } from "@/types";
import { generateAvatarPlaceholder } from "../placeholder";


export const mockTestimonials: Testimonial[] = [
  {
    id: "test_1",
    clientName: "Sarah Johnson",
    designation: "Product Manager",
    company: "BrightWave Inc.",
    review:
      "The team delivered our platform ahead of schedule with exceptional code quality. Communication was clear throughout the project.",
    rating: 5,
    image: generateAvatarPlaceholder("Sarah Johnson", 150),
    order: 1,
  },
  {
    id: "test_2",
    clientName: "David Chen",
    designation: "CTO",
    company: "Nexus Labs",
    review:
      "One of the most reliable developers I have worked with. They understood our requirements quickly and built a robust, scalable solution.",
    rating: 5,
    image: generateAvatarPlaceholder("David Chen", 150),
    order: 2,
  },
  {
    id: "test_3",
    clientName: "Amelia Rodriguez",
    designation: "Founder",
    company: "Studio Bloom",
    review: "Great attention to detail and a strong eye for both backend architecture and frontend polish.",
    rating: 4,
    image: generateAvatarPlaceholder("Amelia Rodriguez", 150),
    order: 3,
  },
  {
    id: "test_4",
    clientName: "Michael Okafor",
    designation: "Engineering Lead",
    company: "Vertex Systems",
    review:
      "The API design made our frontend integration painless. Documentation was thorough and the code was easy to extend.",
    rating: 5,
    image: generateAvatarPlaceholder("Michael Okafor", 150),
    order: 4,
  },
];
