import { mockDelay, generateMockId, paginate, searchItems, slugify } from "../lib/mock-utils";
import { generateThumbnailPlaceholder } from "../lib/placeholder";
import { mockProjects } from "../lib/mock-data/projects";
import { Project, ProjectFormValues } from "../types/project";
import { PaginationParams, PaginationMeta } from "../types/common";

/**
 * Projects service - MOCK IMPLEMENTATION.
 *
 * Real backend equivalents:
 *   GET    /api/v1/projects?page=&limit=&search=&category=&featured=
 *   GET    /api/v1/projects/featured
 *   GET    /api/v1/projects/:slug
 *   POST   /api/v1/projects        (multipart: thumbnail, gallery)
 *   PATCH  /api/v1/projects/:id    (multipart: thumbnail, gallery)
 *   DELETE /api/v1/projects/:id
 */

let projectsState: Project[] = [...mockProjects];

export interface ProjectsListParams extends PaginationParams {
  category?: string;
  featured?: boolean;
}

export interface ProjectsListResult {
  data: Project[];
  pagination: PaginationMeta;
}

export async function getProjects(params: ProjectsListParams = {}): Promise<ProjectsListResult> {
  await mockDelay();
  const { page = 1, limit = 8, search = "", category, featured } = params;

  let filtered = searchItems(projectsState, search, ["title", "description", "technologies"]);
  if (category && category !== "all") {
    filtered = filtered.filter((p) => p.category === category);
  }
  if (featured !== undefined) {
    filtered = filtered.filter((p) => p.featured === featured);
  }
  filtered = [...filtered].sort((a, b) => a.order - b.order);

  const { data, total, totalPages } = paginate(filtered, page, limit);

  return {
    data,
    pagination: {
      total,
      page,
      limit,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    },
  };
}

export async function getFeaturedProjects(): Promise<Project[]> {
  await mockDelay(300);
  return projectsState.filter((p) => p.featured);
}

export async function getProjectById(id: string): Promise<Project> {
  await mockDelay(250);
  const project = projectsState.find((p) => p.id === id);
  if (!project) throw new Error("Project not found");
  return project;
}

export async function createProject(
  values: ProjectFormValues & { thumbnailFile?: File | null }
): Promise<Project> {
  await mockDelay(800);
  const { thumbnailFile, ...rest } = values;
  const newProject: Project = {
    ...rest,
    id: generateMockId("project"),
    slug: slugify(values.title),
    thumbnail: thumbnailFile
      ? URL.createObjectURL(thumbnailFile)
      : generateThumbnailPlaceholder(values.title || generateMockId("seed"), 600, 400, values.title),
    gallery: [],
    order: projectsState.length + 1,
    createdAt: new Date().toISOString(),
  };
  projectsState = [newProject, ...projectsState];
  return newProject;
}

export async function updateProject(
  id: string,
  values: Partial<ProjectFormValues> & { thumbnailFile?: File | null }
): Promise<Project> {
  await mockDelay(800);
  const index = projectsState.findIndex((p) => p.id === id);
  if (index === -1) throw new Error("Project not found");

  const { thumbnailFile, ...rest } = values;
  const updated: Project = {
    ...projectsState[index],
    ...rest,
    slug: rest.title ? slugify(rest.title) : projectsState[index].slug,
    thumbnail: thumbnailFile ? URL.createObjectURL(thumbnailFile) : projectsState[index].thumbnail,
  };
  projectsState[index] = updated;
  return updated;
}

export async function deleteProject(id: string): Promise<void> {
  await mockDelay(500);
  projectsState = projectsState.filter((p) => p.id !== id);
}
