export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  totalPages: number;
}
