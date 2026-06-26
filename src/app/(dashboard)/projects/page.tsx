"use client";

import * as React from "react";
import { Plus, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FormDialog } from "@/components/shared/form-dialog";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { CardGridSkeleton } from "@/components/shared/loading-skeleton";
import { useDebounce } from "@/hooks/use-debounce";
import { PROJECT_CATEGORIES } from "@/constants";
import { Project } from "@/types/project";
import { ProjectFormSchema } from "@/lib/validations/project.schema";
import {
  useCreateProject,
  useDeleteProject,
  useProjects,
  useUpdateProject,
} from "@/features/projects/hooks/use-projects";
import { ProjectForm } from "@/features/projects/components/project-form";
import { ProjectCard } from "@/features/projects/components/project-card";
import { FolderKanban, ChevronLeft, ChevronRight } from "lucide-react";

export default function ProjectsPage() {
  const [page, setPage] = React.useState(1);
  const [search, setSearch] = React.useState("");
  const [category, setCategory] = React.useState("all");
  const [featuredOnly, setFeaturedOnly] = React.useState("all");
  const debouncedSearch = useDebounce(search);

  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editingProject, setEditingProject] = React.useState<Project | null>(null);
  const [deleteTarget, setDeleteTarget] = React.useState<Project | null>(null);

  const { data, isLoading } = useProjects({
    page,
    limit: 6,
    search: debouncedSearch,
    category,
    featured: featuredOnly === "all" ? undefined : featuredOnly === "true",
  });

  const createProject = useCreateProject();
  const updateProject = useUpdateProject();
  const deleteProject = useDeleteProject();

  function handleOpenCreate() {
    setEditingProject(null);
    setDialogOpen(true);
  }

  function handleOpenEdit(project: Project) {
    setEditingProject(project);
    setDialogOpen(true);
  }

  function handleSubmit(values: ProjectFormSchema & { thumbnailFile?: File | null }) {
    if (editingProject) {
      updateProject.mutate(
        { id: editingProject.id, values },
        { onSuccess: () => setDialogOpen(false) }
      );
    } else {
      createProject.mutate(values, { onSuccess: () => setDialogOpen(false) });
    }
  }

  function handleDelete() {
    if (!deleteTarget) return;
    deleteProject.mutate(deleteTarget.id, { onSuccess: () => setDeleteTarget(null) });
  }

  const projects = data?.data ?? [];
  const totalPages = data?.pagination.totalPages ?? 1;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
          <p className="text-sm text-muted-foreground">
            Manage the projects shown in your portfolio.
          </p>
        </div>
        <Button onClick={handleOpenCreate}>
          <Plus className="size-4" />
          Add Project
        </Button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search projects..."
            className="pl-8"
          />
        </div>
        <Select
          value={category}
          onValueChange={(v) => {
            setCategory(v);
            setPage(1);
          }}
        >
          <SelectTrigger className="w-full sm:w-[160px]">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {PROJECT_CATEGORIES.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={featuredOnly}
          onValueChange={(v) => {
            setFeaturedOnly(v);
            setPage(1);
          }}
        >
          <SelectTrigger className="w-full sm:w-[160px]">
            <SelectValue placeholder="Featured" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Projects</SelectItem>
            <SelectItem value="true">Featured Only</SelectItem>
            <SelectItem value="false">Non-Featured</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <CardGridSkeleton count={6} />
      ) : projects.length === 0 ? (
        <EmptyState
          icon={FolderKanban}
          title="No projects found"
          description="Add your first project to showcase it on your portfolio."
          actionLabel="Add Project"
          onAction={handleOpenCreate}
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onEdit={() => handleOpenEdit(project)}
                onDelete={() => setDeleteTarget(project)}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => p - 1)}
                disabled={page <= 1}
              >
                <ChevronLeft className="size-4" />
                Previous
              </Button>
              <span className="text-sm text-muted-foreground">
                Page {page} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => p + 1)}
                disabled={page >= totalPages}
              >
                Next
                <ChevronRight className="size-4" />
              </Button>
            </div>
          )}
        </>
      )}

      <FormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title={editingProject ? "Edit Project" : "Add Project"}
        description={
          editingProject
            ? "Update the details for this project."
            : "Add a new project to your portfolio."
        }
        className="sm:max-w-xl"
      >
        <ProjectForm
          defaultValues={editingProject ?? undefined}
          onSubmit={handleSubmit}
          isSubmitting={createProject.isPending || updateProject.isPending}
          onCancel={() => setDialogOpen(false)}
        />
      </FormDialog>

      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete this project?"
        description={`"${deleteTarget?.title}" will be permanently removed from your portfolio.`}
        confirmLabel="Delete"
        isLoading={deleteProject.isPending}
        onConfirm={handleDelete}
      />
    </div>
  );
}
