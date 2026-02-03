import { IListingRolesResponse } from './listingResponse';
import { IRole, IRoleDetails } from './role';

export interface IRoleResponse {
  message: string;
  isSuccess: boolean;
  data: IRole[];
}

export interface IRoleManagementResponse {
  message: string;
  isSuccess: boolean;
  data: IListingRolesResponse;
}

export interface IAddRoleResponse {
  message: string;
  isSuccess: boolean;
  data: IRole;
}

export interface IRoleDetailsResponse {
  message: string;
  isSuccess: boolean;
  data: IRoleDetails;
}
