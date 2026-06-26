"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import * as messagesService from "@/services/messages.service";
import type { MessagesListParams } from "@/services/messages.service";
import { MessageStatus } from "@/types/common";

const KEY = "messages";

export function useMessages(params: MessagesListParams) {
  return useQuery({
    queryKey: [KEY, params],
    queryFn: () => messagesService.getMessages(params),
  });
}

export function useMessage(id: string | null) {
  return useQuery({
    queryKey: [KEY, "detail", id],
    queryFn: () => messagesService.getMessageById(id!),
    enabled: !!id,
  });
}

export function useUpdateMessageStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: MessageStatus }) =>
      messagesService.updateMessageStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [KEY] });
    },
    onError: (error) => {
      toast.error("Failed to update message", {
        description: error instanceof Error ? error.message : undefined,
      });
    },
  });
}

export function useDeleteMessage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => messagesService.deleteMessage(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [KEY] });
      toast.success("Message deleted");
    },
    onError: (error) => {
      toast.error("Failed to delete message", {
        description: error instanceof Error ? error.message : undefined,
      });
    },
  });
}
