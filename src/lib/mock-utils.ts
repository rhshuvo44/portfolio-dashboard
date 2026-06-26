/**
 * Small helpers used by every mock service to simulate realistic network
 * behavior (latency) and to generate fake IDs for newly created records.
 * None of this is needed once real API calls replace the mock logic.
 */

export const mockDelay = (ms = 400): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const generateMockId = (prefix: string): string =>
  `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

export const slugify = (text: string): string =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "");

export function paginate<T>(
  items: T[],
  page = 1,
  limit = 8
): { data: T[]; total: number; totalPages: number } {
  const total = items.length;
  const totalPages = Math.max(Math.ceil(total / limit), 1);
  const start = (page - 1) * limit;
  const data = items.slice(start, start + limit);
  return { data, total, totalPages };
}

export function searchItems<T>(items: T[], search: string, fields: (keyof T)[]): T[] {
  if (!search) return items;
  const lower = search.toLowerCase();
  return items.filter((item) =>
    fields.some((field) => {
      const value = item[field];
      if (Array.isArray(value)) {
        return value.some((v) => String(v).toLowerCase().includes(lower));
      }
      return String(value ?? "").toLowerCase().includes(lower);
    })
  );
}
