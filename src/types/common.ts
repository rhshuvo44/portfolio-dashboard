/**
 * Common shared types used across the dashboard.
 */

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: {
    pagination?: PaginationMeta;
  };
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  search?: string;
  sort?: string;
}

export type SortDirection = "asc" | "desc";

export interface SocialLink {
  platform: string;
  url: string;
}

export type MessageStatus = "unread" | "read" | "archived";
