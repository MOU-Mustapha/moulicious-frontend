import { IListingNotificationsResponse } from './listingResponse';

export interface INotificationResponse {
  message: string;
  isSuccess: boolean;
  data: IListingNotificationsResponse;
}

export interface INotificationReadResponse {
  message: string;
  isSuccess: boolean;
  data: boolean;
}
