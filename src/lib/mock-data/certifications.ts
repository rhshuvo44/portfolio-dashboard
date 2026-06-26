import { Certification } from "@/types/certification";
import { generateThumbnailPlaceholder } from "../placeholder";

export const mockCertifications: Certification[] = [
  {
    id: "cert_1",
    title: "Meta Front-End Developer Professional Certificate",
    organization: "Meta (Coursera)",
    certificateImage: generateThumbnailPlaceholder("cert1", 500, 350, "Meta Certificate"),
    date: "2022-05-01",
    credentialUrl: "https://coursera.org/verify/example1",
    order: 1,
  },
  {
    id: "cert_2",
    title: "AWS Certified Developer - Associate",
    organization: "Amazon Web Services",
    certificateImage: generateThumbnailPlaceholder("cert2", 500, 350, "AWS Certificate"),
    date: "2023-02-15",
    credentialUrl: "https://aws.amazon.com/verification/example2",
    order: 2,
  },
  {
    id: "cert_3",
    title: "MongoDB Certified Developer Associate",
    organization: "MongoDB University",
    certificateImage: generateThumbnailPlaceholder("cert3", 500, 350, "MongoDB Certificate"),
    date: "2023-08-20",
    credentialUrl: "https://university.mongodb.com/verify/example3",
    order: 3,
  },
  {
    id: "cert_4",
    title: "JavaScript Algorithms and Data Structures",
    organization: "freeCodeCamp",
    certificateImage: generateThumbnailPlaceholder("cert4", 500, 350, "freeCodeCamp"),
    date: "2021-11-10",
    credentialUrl: "https://freecodecamp.org/verify/example4",
    order: 4,
  },
];
