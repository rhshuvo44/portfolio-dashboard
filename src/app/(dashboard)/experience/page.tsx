"use client";

import * as React from "react";
import { Briefcase, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FormDialog } from "@/components/shared/form-dialog";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { TimelineItem } from "@/components/shared/timeline-item";
import { Skeleton } from "@/components/ui/skeleton";
import { Experience } from "@/types/experience";
import { ExperienceFormSchema } from "@/lib/validations/experience.schema";
import {
  useCreateExperience,
  useDeleteExperience,
  useExperienceList,
  useUpdateExperience,
} from "@/features/experience/hooks/use-experience";
import { ExperienceForm } from "@/features/experience/components/experience-form";

export default function ExperiencePage() {
  const { data: experienceList, isLoading } = useExperienceList();

  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Experience | null>(null);
  const [deleteTarget, setDeleteTarget] = React.useState<Experience | null>(null);

  const createExperience = useCreateExperience();
  const updateExperience = useUpdateExperience();
  const deleteExperience = useDeleteExperience();

  function handleOpenCreate() {
    setEditing(null);
    setDialogOpen(true);
  }

  function handleSubmit(values: ExperienceFormSchema) {
    if (editing) {
      updateExperience.mutate({ id: editing.id, values }, { onSuccess: () => setDialogOpen(false) });
    } else {
      createExperience.mutate(values, { onSuccess: () => setDialogOpen(false) });
    }
  }

  function handleDelete() {
    if (!deleteTarget) return;
    deleteExperience.mutate(deleteTarget.id, { onSuccess: () => setDeleteTarget(null) });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Experience</h1>
          <p className="text-sm text-muted-foreground">
            Manage your professional work history.
          </p>
        </div>
        <Button onClick={handleOpenCreate}>
          <Plus className="size-4" />
          Add Experience
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-32 w-full rounded-xl" />
          ))}
        </div>
      ) : !experienceList?.length ? (
        <EmptyState
          icon={Briefcase}
          title="No experience added yet"
          description="Add your work history to showcase your professional journey."
          actionLabel="Add Experience"
          onAction={handleOpenCreate}
        />
      ) : (
        <div className="space-y-4">
          {experienceList.map((exp) => (
            <TimelineItem
              key={exp.id}
              icon={Briefcase}
              title={exp.position}
              subtitle={exp.company}
              meta={exp.duration}
              description={exp.description}
              badge={exp.isCurrent ? "Current" : undefined}
              onEdit={() => {
                setEditing(exp);
                setDialogOpen(true);
              }}
              onDelete={() => setDeleteTarget(exp)}
            />
          ))}
        </div>
      )}

      <FormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title={editing ? "Edit Experience" : "Add Experience"}
        description={
          editing ? "Update this work experience entry." : "Add a new role to your work history."
        }
      >
        <ExperienceForm
          defaultValues={editing ?? undefined}
          onSubmit={handleSubmit}
          isSubmitting={createExperience.isPending || updateExperience.isPending}
          onCancel={() => setDialogOpen(false)}
        />
      </FormDialog>

      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete this experience entry?"
        description={`Your role at "${deleteTarget?.company}" will be permanently removed.`}
        confirmLabel="Delete"
        isLoading={deleteExperience.isPending}
        onConfirm={handleDelete}
      />
    </div>
  );
}
