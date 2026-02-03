import { ICategory, ICategoryDetails } from './category';
import { IListingCategoriesResponse } from './listingResponse';

export interface ICategoryResponse {
  message: string;
  isSuccess: boolean;
  data: ICategory[];
}

export interface ICategoryManagementResponse {
  message: string;
  isSuccess: boolean;
  data: IListingCategoriesResponse;
}

export interface IAddCategoryResponse {
  message: string;
  isSuccess: boolean;
  data: ICategory;
}

export interface ICategoryDetailsResponse {
  message: string;
  isSuccess: boolean;
  data: ICategoryDetails;
}
