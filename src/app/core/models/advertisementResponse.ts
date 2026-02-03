import { IAdvertisement, IAdvertisementDetails } from './advertisement';
import { IListingAdvertisementsResponse } from './listingResponse';

export interface IAdvertisementResponse {
  message: string;
  isSuccess: boolean;
  data: IAdvertisement[];
}

export interface IAdvertisementManagementResponse {
  message: string;
  isSuccess: boolean;
  data: IListingAdvertisementsResponse;
}

export interface IAddAdvertisementResponse {
  message: string;
  isSuccess: boolean;
  data: IAdvertisement;
}

export interface IAdvertisementDetailsResponse {
  message: string;
  isSuccess: boolean;
  data: IAdvertisementDetails;
}
