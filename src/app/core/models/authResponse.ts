import { IAuthUser } from './user';

export interface IAuthResponse {
  message: string;
  isSuccess: boolean;
  data: IAuthUser;
}
