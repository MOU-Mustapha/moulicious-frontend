export interface IProductsFilterOptions {
  pageNumber: number;
  pageSize: number;
  orderBy?: string;
  orderLabel?: string;
  asc?: boolean;
  searchKey?: string;
  categoryIds?: string[];
  brandIds?: string[];
  ratings?: string[];
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  status?: number;
}
