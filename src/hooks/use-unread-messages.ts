"use client";

import { useQuery } from "@tanstack/react-query";
import { messagesService } from "@/services";

export function useUnreadMessagesCount() {
  return useQuery({
    queryKey: ["messages", "unread-count"],
    queryFn: () => messagesService.getUnreadCount(),
    refetchInterval: 30_000,
  });
}
