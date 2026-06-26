"use client";

import * as React from "react";
import { GraduationCap, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FormDialog } from "@/components/shared/form-dialog";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { TimelineItem } from "@/components/shared/timeline-item";
import { Skeleton } from "@/components/ui/skeleton";
import { Education } from "@/types/education";
import { EducationFormSchema } from "@/lib/validations/education.schema";
import {
  useCreateEducation,
  useDeleteEducation,
  useEducationList,
  useUpdateEducation,
} from "@/features/education/hooks/use-education";
import { EducationForm } from "@/features/education/components/education-form";

export default function EducationPage() {
  const { data: educationList, isLoading } = useEducationList();

  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Education | null>(null);
  const [deleteTarget, setDeleteTarget] = React.useState<Education | null>(null);

  const createEducation = useCreateEducation();
  const updateEducation = useUpdateEducation();
  const deleteEducation = useDeleteEducation();

  function handleOpenCreate() {
    setEditing(null);
    setDialogOpen(true);
  }

  function handleSubmit(values: EducationFormSchema) {
    if (editing) {
      updateEducation.mutate({ id: editing.id, values }, { onSuccess: () => setDialogOpen(false) });
    } else {
      createEducation.mutate(values, { onSuccess: () => setDialogOpen(false) });
    }
  }

  function handleDelete() {
    if (!deleteTarget) return;
    deleteEducation.mutate(deleteTarget.id, { onSuccess: () => setDeleteTarget(null) });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Education</h1>
          <p className="text-sm text-muted-foreground">Manage your academic background.</p>
        </div>
        <Button onClick={handleOpenCreate}>
          <Plus className="size-4" />
          Add Education
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {Array.from({ length: 2 }).map((_, i) => (
            <Skeleton key={i} className="h-28 w-full rounded-xl" />
          ))}
        </div>
      ) : !educationList?.length ? (
        <EmptyState
          icon={GraduationCap}
          title="No education added yet"
          description="Add your academic background to complete your portfolio."
          actionLabel="Add Education"
          onAction={handleOpenCreate}
        />
      ) : (
        <div className="space-y-4">
          {educationList.map((edu) => (
            <TimelineItem
              key={edu.id}
              icon={GraduationCap}
              title={edu.degree}
              subtitle={edu.institution}
              meta={edu.year}
              description={edu.description}
              onEdit={() => {
                setEditing(edu);
                setDialogOpen(true);
              }}
              onDelete={() => setDeleteTarget(edu)}
            />
          ))}
        </div>
      )}

      <FormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title={editing ? "Edit Education" : "Add Education"}
        description={editing ? "Update this education entry." : "Add a new academic credential."}
      >
        <EducationForm
          defaultValues={editing ?? undefined}
          onSubmit={handleSubmit}
          isSubmitting={createEducation.isPending || updateEducation.isPending}
          onCancel={() => setDialogOpen(false)}
        />
      </FormDialog>

      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete this education entry?"
        description={`"${deleteTarget?.degree}" will be permanently removed.`}
        confirmLabel="Delete"
        isLoading={deleteEducation.isPending}
        onConfirm={handleDelete}
      />
    </div>
  );
}
