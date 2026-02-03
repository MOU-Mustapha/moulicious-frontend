import { IProductDetails, IProductDetailsAdmin } from './productDetails';

export interface IProductDetailsResponse {
  message: string;
  isSuccess: boolean;
  data: IProductDetails;
}

export interface IProductDetailsAdminResponse {
  message: string;
  isSuccess: boolean;
  data: IProductDetailsAdmin;
}
