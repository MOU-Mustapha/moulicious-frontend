export interface IAuthUser {
  isAuthenticated: boolean;
  userId: number;
  userName: string;
  email: string;
  roleId: number;
  roleName: string;
  token: string;
  expiresOn: Date;
  refreshToken: string;
  refreshTokenExpiresOn: Date;
}

export interface IUser {
  id: number;
  name: string;
  email: string;
  roleId: number;
  roleName: string;
  modifiedDate: Date;
  status: number;
  isUserActive: boolean;
  unreadMessages: number;
}

export interface IAddUser {
  name: string;
  email: string;
  roleId: number;
}

export interface IUserComment {
  id: number;
  modifiedDate: Date;
  userId: number;
  userName: string;
  commentedUserId: number;
  comment: string;
}

export interface IUserDetails {
  id: number;
  name: string;
  email: string;
  roleId: number;
  roleName: string;
  modifiedDate: Date;
  status: number;
  isUserActive: boolean;
  overallComment: string;
  nameComments: IUserComment[];
  emailComments: IUserComment[];
  roleComments: IUserComment[];
}
