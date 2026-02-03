import { IBrand, IBrandDetails } from './brand';
import { IListingBrandsResponse } from './listingResponse';

export interface IBrandResponse {
  message: string;
  isSuccess: boolean;
  data: IBrand[];
}

export interface IBrandManagementResponse {
  message: string;
  isSuccess: boolean;
  data: IListingBrandsResponse;
}

export interface IAddBrandResponse {
  message: string;
  isSuccess: boolean;
  data: IBrand;
}

export interface IBrandDetailsResponse {
  message: string;
  isSuccess: boolean;
  data: IBrandDetails;
}
