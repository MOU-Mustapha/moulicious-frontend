import { IListingFavoriteResponse } from './listingResponse';

export interface IFavoriteProductsResponse {
  message: string;
  isSuccess: boolean;
  data: IListingFavoriteResponse;
}
