export interface IRole {
  id: number;
  name: string;
  modifiedDate: Date;
  status: number;
}

export interface IAddRole {
  name: string;
}

export interface IRoleComment {
  id: number;
  modifiedDate: Date;
  userId: number;
  userName: string;
  roleId: number;
  comment: string;
}

export interface IRoleDetails {
  id: number;
  name: string;
  modifiedDate: Date;
  status: number;
  overallComment: string;
  nameComments: IRoleComment[];
}
