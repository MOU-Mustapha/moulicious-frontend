import { IListingResponse } from './listingResponse';
import { IProduct } from './product';

export interface IProductResponse {
  message: string;
  isSuccess: boolean;
  data: IListingResponse;
}

export interface IAddProductResponse {
  message: string;
  isSuccess: boolean;
  data: IProduct;
}
