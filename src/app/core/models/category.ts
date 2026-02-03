export interface ICategory {
  id: number;
  name: string;
  image: string;
  modifiedDate: Date;
  userId: number;
  userName: string;
  status: number;
}

export interface ICategoryComment {
  id: number;
  modifiedDate: Date;
  userId: number;
  userName: string;
  categoryId: number;
  comment: string;
}

export interface ICategoryDetails {
  id: number;
  name: string;
  image: string;
  modifiedDate: Date;
  userId: number;
  userName: string;
  status: number;
  overallComment: string;
  nameComments: ICategoryComment[];
  imageComments: ICategoryComment[];
}
