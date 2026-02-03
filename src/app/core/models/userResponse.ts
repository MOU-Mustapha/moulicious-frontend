import { IListingUsersResponse } from './listingResponse';
import { IUser, IUserDetails } from './user';

export interface IUsersResponse {
  message: string;
  isSuccess: boolean;
  data: IListingUsersResponse;
}

export interface IAddUserResponse {
  message: string;
  isSuccess: boolean;
  data: IUser;
}

export interface IUserDetailsResponse {
  message: string;
  isSuccess: boolean;
  data: IUserDetails;
}
