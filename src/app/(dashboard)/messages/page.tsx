"use client";

import * as React from "react";
import { formatDistanceToNow } from "date-fns";
import { Archive, Mail, MailOpen, Search, Trash2 } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { EmptyState } from "@/components/shared/empty-state";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useDebounce } from "@/hooks/use-debounce";
import { ContactMessage } from "@/types/message";
import { MessageStatus } from "@/types/common";
import {
  useDeleteMessage,
  useMessage,
  useMessages,
  useUpdateMessageStatus,
} from "@/features/messages/hooks/use-messages";

function StatusBadge({ status }: { status: MessageStatus }) {
  const variants: Record<MessageStatus, "default" | "secondary" | "outline"> = {
    unread: "default",
    read: "secondary",
    archived: "outline",
  };
  return (
    <Badge variant={variants[status]} className="text-[10px] capitalize">
      {status}
    </Badge>
  );
}

export default function MessagesPage() {
  const [search, setSearch] = React.useState("");
  const [status, setStatus] = React.useState<MessageStatus | "all">("all");
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = React.useState<ContactMessage | null>(null);
  const debouncedSearch = useDebounce(search);

  const { data, isLoading } = useMessages({ search: debouncedSearch, status, limit: 50 });
  const messages = data?.data ?? [];
  const effectiveSelectedId = selectedId ?? messages[0]?.id ?? null;
  const { data: selectedMessage } = useMessage(effectiveSelectedId);
  const updateStatus = useUpdateMessageStatus();
  const deleteMessage = useDeleteMessage();

  function handleDelete() {
    if (!deleteTarget) return;
    deleteMessage.mutate(deleteTarget.id, {
      onSuccess: () => {
        if (selectedId === deleteTarget.id) setSelectedId(null);
        setDeleteTarget(null);
      },
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Messages</h1>
        <p className="text-sm text-muted-foreground">
          View and manage messages submitted through your contact form.
        </p>
      </div>

      <div className="grid grid-cols-1 overflow-hidden rounded-lg border lg:grid-cols-[360px_1fr]">
        {/* Message list */}
        <div className="flex flex-col border-b lg:border-b-0 lg:border-r">
          <div className="flex flex-col gap-2 border-b p-3">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search messages..."
                className="pl-8"
              />
            </div>
            <Select value={status} onValueChange={(v) => setStatus(v as MessageStatus | "all")}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Messages</SelectItem>
                <SelectItem value="unread">Unread</SelectItem>
                <SelectItem value="read">Read</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <ScrollArea className="h-[600px]">
            {isLoading ? (
              <div className="space-y-3 p-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            ) : messages.length === 0 ? (
              <div className="p-4">
                <EmptyState icon={Mail} title="No messages found" />
              </div>
            ) : (
              <div className="flex flex-col">
                {messages.map((msg) => (
                  <button
                    key={msg.id}
                    onClick={() => setSelectedId(msg.id)}
                    className={cn(
                      "flex flex-col gap-1 border-b px-4 py-3 text-left transition-colors hover:bg-accent",
                      effectiveSelectedId === msg.id && "bg-accent",
                      msg.status === "unread" && "bg-primary/[0.03]"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "truncate text-sm",
                          msg.status === "unread" ? "font-semibold" : "font-medium"
                        )}
                      >
                        {msg.name}
                      </span>
                      <span className="shrink-0 text-[11px] text-muted-foreground">
                        {formatDistanceToNow(new Date(msg.createdAt), { addSuffix: true })}
                      </span>
                    </div>
                    <span className="truncate text-xs text-muted-foreground">{msg.subject}</span>
                    <div className="flex items-center justify-between">
                      <span className="truncate text-xs text-muted-foreground/70">
                        {msg.email}
                      </span>
                      <StatusBadge status={msg.status} />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </ScrollArea>
        </div>

        {/* Message detail */}
        <div className="flex flex-col">
          {!selectedMessage ? (
            <div className="flex flex-1 items-center justify-center p-10">
              <EmptyState icon={MailOpen} title="Select a message to read" />
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-start justify-between gap-3 border-b p-4">
                <div className="space-y-1">
                  <h2 className="text-lg font-semibold">{selectedMessage.subject}</h2>
                  <p className="text-sm text-muted-foreground">
                    From <span className="font-medium text-foreground">{selectedMessage.name}</span>{" "}
                    &lt;{selectedMessage.email}&gt;
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(selectedMessage.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  {selectedMessage.status !== "archived" ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        updateStatus.mutate({ id: selectedMessage.id, status: "archived" })
                      }
                    >
                      <Archive className="size-4" />
                      Archive
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateStatus.mutate({ id: selectedMessage.id, status: "read" })}
                    >
                      <MailOpen className="size-4" />
                      Unarchive
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-destructive hover:text-destructive"
                    onClick={() => setDeleteTarget(selectedMessage)}
                  >
                    <Trash2 className="size-4" />
                    Delete
                  </Button>
                </div>
              </div>
              <div className="flex-1 p-6">
                <p className="whitespace-pre-line text-sm leading-relaxed text-foreground">
                  {selectedMessage.message}
                </p>
              </div>
              <div className="border-t p-4">
                <Button asChild>
                  <a href={`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`}>
                    <Mail className="size-4" />
                    Reply via Email
                  </a>
                </Button>
              </div>
            </>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete this message?"
        description={`The message from "${deleteTarget?.name}" will be permanently removed.`}
        confirmLabel="Delete"
        isLoading={deleteMessage.isPending}
        onConfirm={handleDelete}
      />
    </div>
  );
}
