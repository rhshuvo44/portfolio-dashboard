"use client";

import * as React from "react";
import { ColumnDef } from "@tanstack/react-table";
import { Pencil, Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DataTable } from "@/components/shared/data-table";
import { FormDialog } from "@/components/shared/form-dialog";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { useDebounce } from "@/hooks/use-debounce";
import { SKILL_CATEGORIES, DEFAULT_PAGE_SIZE } from "@/constants";
import { Skill } from "@/types/skill";
import { SkillFormSchema } from "@/lib/validations/skill.schema";
import {
  useCreateSkill,
  useDeleteSkill,
  useSkills,
  useUpdateSkill,
} from "@/features/skills/hooks/use-skills";
import { SkillForm } from "@/features/skills/components/skill-form";

export default function SkillsPage() {
  const [page, setPage] = React.useState(1);
  const [limit, setLimit] = React.useState(DEFAULT_PAGE_SIZE);
  const [search, setSearch] = React.useState("");
  const [category, setCategory] = React.useState("all");
  const debouncedSearch = useDebounce(search);

  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editingSkill, setEditingSkill] = React.useState<Skill | null>(null);
  const [deleteTarget, setDeleteTarget] = React.useState<Skill | null>(null);

  const { data, isLoading } = useSkills({
    page,
    limit,
    search: debouncedSearch,
    category,
  });

  const createSkill = useCreateSkill();
  const updateSkill = useUpdateSkill();
  const deleteSkill = useDeleteSkill();

  function handleOpenCreate() {
    setEditingSkill(null);
    setDialogOpen(true);
  }

  function handleOpenEdit(skill: Skill) {
    setEditingSkill(skill);
    setDialogOpen(true);
  }

  function handleSubmit(values: SkillFormSchema) {
    if (editingSkill) {
      updateSkill.mutate(
        { id: editingSkill.id, values },
        { onSuccess: () => setDialogOpen(false) }
      );
    } else {
      createSkill.mutate(values, { onSuccess: () => setDialogOpen(false) });
    }
  }

  function handleDelete() {
    if (!deleteTarget) return;
    deleteSkill.mutate(deleteTarget.id, {
      onSuccess: () => setDeleteTarget(null),
    });
  }

  const columns: ColumnDef<Skill>[] = [
    {
      accessorKey: "name",
      header: "Name",
      cell: ({ row }) => <span className="font-medium">{row.original.name}</span>,
    },
    {
      accessorKey: "category",
      header: "Category",
      cell: ({ row }) => <Badge variant="secondary">{row.original.category}</Badge>,
    },
    {
      accessorKey: "percentage",
      header: "Percentage",
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Progress value={row.original.percentage} className="w-24" />
          <span className="text-sm text-muted-foreground">{row.original.percentage}%</span>
        </div>
      ),
    },
    {
      id: "actions",
      header: () => <span className="sr-only">Actions</span>,
      cell: ({ row }) => (
        <div className="flex justify-end gap-1">
          <Button variant="ghost" size="icon" onClick={() => handleOpenEdit(row.original)}>
            <Pencil className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-destructive hover:text-destructive"
            onClick={() => setDeleteTarget(row.original)}
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Skills</h1>
          <p className="text-sm text-muted-foreground">
            Manage the skills displayed on your portfolio.
          </p>
        </div>
        <Button onClick={handleOpenCreate}>
          <Plus className="size-4" />
          Add Skill
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={data?.data ?? []}
        isLoading={isLoading}
        searchValue={search}
        onSearchChange={(v) => {
          setSearch(v);
          setPage(1);
        }}
        searchPlaceholder="Search skills..."
        page={page}
        totalPages={data?.pagination.totalPages ?? 1}
        onPageChange={setPage}
        pageSize={limit}
        onPageSizeChange={(size) => {
          setLimit(size);
          setPage(1);
        }}
        total={data?.pagination.total}
        emptyTitle="No skills found"
        emptyDescription="Add your first skill to showcase it on your portfolio."
        toolbar={
          <Select
            value={category}
            onValueChange={(v) => {
              setCategory(v);
              setPage(1);
            }}
          >
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {SKILL_CATEGORIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        }
      />

      <FormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title={editingSkill ? "Edit Skill" : "Add Skill"}
        description={
          editingSkill
            ? "Update the details for this skill."
            : "Add a new skill to display on your portfolio."
        }
      >
        <SkillForm
          defaultValues={editingSkill ?? undefined}
          onSubmit={handleSubmit}
          isSubmitting={createSkill.isPending || updateSkill.isPending}
          onCancel={() => setDialogOpen(false)}
        />
      </FormDialog>

      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete this skill?"
        description={`"${deleteTarget?.name}" will be permanently removed from your portfolio.`}
        confirmLabel="Delete"
        isLoading={deleteSkill.isPending}
        onConfirm={handleDelete}
      />
    </div>
  );
}
