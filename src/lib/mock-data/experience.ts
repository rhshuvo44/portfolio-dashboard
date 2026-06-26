import { Experience } from "@/types/experience";

export const mockExperience: Experience[] = [
  {
    id: "exp_1",
    company: "TechNova Solutions",
    position: "Senior Full Stack Developer",
    duration: "Jan 2023 - Present",
    isCurrent: true,
    description:
      "Leading development of client web applications using Next.js and Node.js. Mentoring junior developers and architecting scalable backend systems.",
    order: 1,
  },
  {
    id: "exp_2",
    company: "PixelForge Studio",
    position: "Full Stack Developer",
    duration: "Jun 2021 - Dec 2022",
    isCurrent: false,
    description:
      "Built and maintained multiple client-facing web applications. Implemented RESTful APIs and integrated third-party payment and authentication services.",
    order: 2,
  },
  {
    id: "exp_3",
    company: "CodeCraft Agency",
    position: "Junior Web Developer",
    duration: "Aug 2019 - May 2021",
    isCurrent: false,
    description:
      "Developed responsive websites and landing pages for small business clients using React and WordPress.",
    order: 3,
  },
];
