"use client";

import * as React from "react";
import { Pencil, Plus, Quote, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { FormDialog } from "@/components/shared/form-dialog";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { CardGridSkeleton } from "@/components/shared/loading-skeleton";
import { StarRatingDisplay } from "@/components/shared/star-rating";
import { Testimonial } from "@/types/testimonial";
import { TestimonialFormSchema } from "@/lib/validations/testimonial.schema";
import {
  useCreateTestimonial,
  useDeleteTestimonial,
  useTestimonials,
  useUpdateTestimonial,
} from "@/features/testimonials/hooks/use-testimonials";
import { TestimonialForm } from "@/features/testimonials/components/testimonial-form";

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function TestimonialsPage() {
  const { data: testimonials, isLoading } = useTestimonials();

  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Testimonial | null>(null);
  const [deleteTarget, setDeleteTarget] = React.useState<Testimonial | null>(null);

  const createTestimonial = useCreateTestimonial();
  const updateTestimonial = useUpdateTestimonial();
  const deleteTestimonial = useDeleteTestimonial();

  function handleOpenCreate() {
    setEditing(null);
    setDialogOpen(true);
  }

  function handleSubmit(values: TestimonialFormSchema & { imageFile?: File | null }) {
    if (editing) {
      updateTestimonial.mutate(
        { id: editing.id, values },
        { onSuccess: () => setDialogOpen(false) }
      );
    } else {
      createTestimonial.mutate(values, { onSuccess: () => setDialogOpen(false) });
    }
  }

  function handleDelete() {
    if (!deleteTarget) return;
    deleteTestimonial.mutate(deleteTarget.id, { onSuccess: () => setDeleteTarget(null) });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Testimonials</h1>
          <p className="text-sm text-muted-foreground">
            Manage client reviews shown on your portfolio.
          </p>
        </div>
        <Button onClick={handleOpenCreate}>
          <Plus className="size-4" />
          Add Testimonial
        </Button>
      </div>

      {isLoading ? (
        <CardGridSkeleton count={4} />
      ) : !testimonials?.length ? (
        <EmptyState
          icon={Quote}
          title="No testimonials added yet"
          description="Add client reviews to build trust with potential clients."
          actionLabel="Add Testimonial"
          onAction={handleOpenCreate}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id}>
              <CardContent className="space-y-3">
                <Quote className="size-6 text-primary/30" />
                <p className="text-sm leading-relaxed text-muted-foreground">
                  &ldquo;{testimonial.review}&rdquo;
                </p>
                <StarRatingDisplay value={testimonial.rating} />
                <div className="flex items-center gap-3 pt-2">
                  <Avatar className="size-10">
                    <AvatarImage src={testimonial.image} alt={testimonial.clientName} />
                    <AvatarFallback>{getInitials(testimonial.clientName)}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{testimonial.clientName}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {testimonial.designation}
                      {testimonial.company ? ` · ${testimonial.company}` : ""}
                    </p>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-end gap-1 border-t py-3">
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-8"
                  onClick={() => {
                    setEditing(testimonial);
                    setDialogOpen(true);
                  }}
                >
                  <Pencil className="size-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-8 text-destructive hover:text-destructive"
                  onClick={() => setDeleteTarget(testimonial)}
                >
                  <Trash2 className="size-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      <FormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title={editing ? "Edit Testimonial" : "Add Testimonial"}
        description={
          editing ? "Update this client testimonial." : "Add a new client review to your portfolio."
        }
      >
        <TestimonialForm
          defaultValues={editing ?? undefined}
          onSubmit={handleSubmit}
          isSubmitting={createTestimonial.isPending || updateTestimonial.isPending}
          onCancel={() => setDialogOpen(false)}
        />
      </FormDialog>

      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete this testimonial?"
        description={`The review from "${deleteTarget?.clientName}" will be permanently removed.`}
        confirmLabel="Delete"
        isLoading={deleteTestimonial.isPending}
        onConfirm={handleDelete}
      />
    </div>
  );
}
