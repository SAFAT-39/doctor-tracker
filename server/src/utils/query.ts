// Lowercase words stored on each record so that search can use an index.
export function buildSearchTokens(...values: (string | null | undefined)[]) {
  const words = values.flatMap((value) => value?.toLowerCase().split(/\s+/) ?? []);
  return [...new Set(words.filter(Boolean))];
}

const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Every typed word must be the start of some stored word. The ^ anchor lets MongoDB use the index.
export function searchFilter(search?: string) {
  const words = buildSearchTokens(search);
  if (words.length === 0) return {};
  return { $and: words.map((word) => ({ searchTokens: { $regex: `^${escapeRegex(word)}` } })) };
}

// Both ends are inclusive calendar days in UTC.
export function dateRangeFilter(field: string, from?: string, to?: string) {
  if (!from && !to) return {};
  const range: { $gte?: Date; $lt?: Date } = {};
  if (from) range.$gte = new Date(from);
  if (to) range.$lt = new Date(new Date(to).getTime() + 24 * 60 * 60 * 1000);
  return { [field]: range };
}

export function pageResult<T>(items: T[], total: number, page: number, limit: number) {
  return { items, total, page, totalPages: Math.ceil(total / limit) };
}
