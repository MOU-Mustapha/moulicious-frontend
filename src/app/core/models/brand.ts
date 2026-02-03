export interface IBrand {
  id: number;
  name: string;
  image: string;
  modifiedDate: Date;
  userId: number;
  userName: string;
  status: number;
}

export interface IBrandComment {
  id: number;
  modifiedDate: Date;
  userId: number;
  userName: string;
  brandId: number;
  comment: string;
}

export interface IBrandDetails {
  id: number;
  name: string;
  image: string;
  modifiedDate: Date;
  userId: number;
  userName: string;
  status: number;
  overallComment: string;
  nameComments: IBrandComment[];
  imageComments: IBrandComment[];
}
