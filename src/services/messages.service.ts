// import { mockDelay, paginate, searchItems } from "@/lib/mock-utils";
// import { mockMessages } from "@/lib/mock-data/messages";
// import { ContactMessage } from "@/types/message";
// import { MessageStatus, PaginationParams, PaginationMeta } from "@/types/common";

import { mockMessages } from "../lib/mock-data";
import { mockDelay, paginate, searchItems } from "../lib/mock-utils";
import { ContactMessage, MessageStatus, PaginationMeta, PaginationParams } from "../types";

/**
 * Contact messages service - MOCK IMPLEMENTATION.
 *
 * Real backend equivalents:
 *   GET    /api/v1/contact?page=&limit=&search=&isRead=
 *   GET    /api/v1/contact/:id   (also marks as read)
 *   DELETE /api/v1/contact/:id
 */

let messagesState: ContactMessage[] = [...mockMessages];

export interface MessagesListParams extends PaginationParams {
  status?: MessageStatus | "all";
}

export interface MessagesListResult {
  data: ContactMessage[];
  pagination: PaginationMeta;
}

export async function getMessages(params: MessagesListParams = {}): Promise<MessagesListResult> {
  await mockDelay();
  const { page = 1, limit = 10, search = "", status = "all" } = params;

  let filtered = searchItems(messagesState, search, ["name", "email", "subject", "message"]);
  if (status !== "all") {
    filtered = filtered.filter((m) => m.status === status);
  }
  filtered = [...filtered].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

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

export async function getMessageById(id: string): Promise<ContactMessage> {
  await mockDelay(300);
  const index = messagesState.findIndex((m) => m.id === id);
  if (index === -1) throw new Error("Message not found");
  if (messagesState[index].status === "unread") {
    messagesState[index] = { ...messagesState[index], status: "read" };
  }
  return messagesState[index];
}

export async function updateMessageStatus(
  id: string,
  status: MessageStatus
): Promise<ContactMessage> {
  await mockDelay(400);
  const index = messagesState.findIndex((m) => m.id === id);
  if (index === -1) throw new Error("Message not found");
  messagesState[index] = { ...messagesState[index], status };
  return messagesState[index];
}

export async function deleteMessage(id: string): Promise<void> {
  await mockDelay(500);
  messagesState = messagesState.filter((m) => m.id !== id);
}

export async function getUnreadCount(): Promise<number> {
  await mockDelay(150);
  return messagesState.filter((m) => m.status === "unread").length;
}
