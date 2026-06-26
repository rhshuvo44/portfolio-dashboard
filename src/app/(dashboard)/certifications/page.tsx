"use client";

import * as React from "react";
import Image from "next/image";
import { format } from "date-fns";
import { Award, ExternalLink, Pencil, Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { FormDialog } from "@/components/shared/form-dialog";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { CardGridSkeleton } from "@/components/shared/loading-skeleton";
import { Certification } from "@/types/certification";
import { CertificationFormSchema } from "@/lib/validations/certification.schema";
import {
  useCertifications,
  useCreateCertification,
  useDeleteCertification,
  useUpdateCertification,
} from "@/features/certifications/hooks/use-certifications";
import { CertificationForm } from "@/features/certifications/components/certification-form";

export default function CertificationsPage() {
  const { data: certifications, isLoading } = useCertifications();

  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Certification | null>(null);
  const [deleteTarget, setDeleteTarget] = React.useState<Certification | null>(null);

  const createCertification = useCreateCertification();
  const updateCertification = useUpdateCertification();
  const deleteCertification = useDeleteCertification();

  function handleOpenCreate() {
    setEditing(null);
    setDialogOpen(true);
  }

  function handleSubmit(values: CertificationFormSchema & { imageFile?: File | null }) {
    if (editing) {
      updateCertification.mutate(
        { id: editing.id, values },
        { onSuccess: () => setDialogOpen(false) }
      );
    } else {
      createCertification.mutate(values, { onSuccess: () => setDialogOpen(false) });
    }
  }

  function handleDelete() {
    if (!deleteTarget) return;
    deleteCertification.mutate(deleteTarget.id, { onSuccess: () => setDeleteTarget(null) });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Certifications</h1>
          <p className="text-sm text-muted-foreground">
            Manage certificates and credentials shown on your portfolio.
          </p>
        </div>
        <Button onClick={handleOpenCreate}>
          <Plus className="size-4" />
          Add Certification
        </Button>
      </div>

      {isLoading ? (
        <CardGridSkeleton count={4} />
      ) : !certifications?.length ? (
        <EmptyState
          icon={Award}
          title="No certifications added yet"
          description="Add your certificates to build credibility with visitors."
          actionLabel="Add Certification"
          onAction={handleOpenCreate}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <Card key={cert.id} className="overflow-hidden py-0">
              <div className="relative h-36 w-full bg-muted">
                <Image
                  src={cert.certificateImage}
                  alt={cert.title}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <CardContent className="space-y-1 pt-4">
                <h3 className="line-clamp-1 font-semibold leading-tight">{cert.title}</h3>
                <p className="text-sm text-muted-foreground">{cert.organization}</p>
                <p className="text-xs text-muted-foreground/80">
                  Issued {format(new Date(cert.date), "MMM yyyy")}
                </p>
              </CardContent>
              <CardFooter className="flex items-center justify-between border-t py-3">
                {cert.credentialUrl ? (
                  <Button variant="ghost" size="sm" asChild className="h-8 px-2 text-xs">
                    <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="size-3.5" />
                      Verify
                    </a>
                  </Button>
                ) : (
                  <span />
                )}
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-8"
                    onClick={() => {
                      setEditing(cert);
                      setDialogOpen(true);
                    }}
                  >
                    <Pencil className="size-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-8 text-destructive hover:text-destructive"
                    onClick={() => setDeleteTarget(cert)}
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      <FormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title={editing ? "Edit Certification" : "Add Certification"}
        description={
          editing ? "Update this certification's details." : "Add a new certificate to your portfolio."
        }
      >
        <CertificationForm
          defaultValues={editing ?? undefined}
          onSubmit={handleSubmit}
          isSubmitting={createCertification.isPending || updateCertification.isPending}
          onCancel={() => setDialogOpen(false)}
        />
      </FormDialog>

      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete this certification?"
        description={`"${deleteTarget?.title}" will be permanently removed.`}
        confirmLabel="Delete"
        isLoading={deleteCertification.isPending}
        onConfirm={handleDelete}
      />
    </div>
  );
}
