import { IListingCartResponse } from './listingResponse';

export interface ICartProductsResponse {
  message: string;
  isSuccess: boolean;
  data: IListingCartResponse;
}
