export interface ProjectGalleryImage {
  url: string;
  publicId?: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  thumbnail: string;
  gallery: ProjectGalleryImage[];
  technologies: string[];
  category: string;
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  order: number;
  createdAt: string;
}

export type ProjectFormValues = {
  title: string;
  description: string;
  technologies: string[];
  category: string;
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
};
