import { IBannerDetails, IBannerImage } from './bannerImage';
import { IListingBannersResponse } from './listingResponse';

export interface IBannerImageResponse {
  message: string;
  isSuccess: boolean;
  data: IBannerImage[];
}

export interface IBannerManagementResponse {
  message: string;
  isSuccess: boolean;
  data: IListingBannersResponse;
}

export interface IAddBannerResponse {
  message: string;
  isSuccess: boolean;
  data: IBannerImage;
}

export interface IBannerDetailsResponse {
  message: string;
  isSuccess: boolean;
  data: IBannerDetails;
}
