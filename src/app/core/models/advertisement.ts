export interface IAdvertisement {
  id: number;
  description: string;
  image: string;
  modifiedDate: Date;
  categoryId: number;
  categoryName: string;
  userId: number;
  userName: string;
  status: number;
}

export interface IAdvertisementComment {
  id: number;
  modifiedDate: Date;
  userId: number;
  userName: string;
  advertisementId: number;
  comment: string;
}

export interface IAdvertisementDetails {
  id: number;
  description: string;
  image: string;
  modifiedDate: Date;
  categoryId: number;
  categoryName: string;
  userId: number;
  userName: string;
  status: number;
  overallComment: string;
  imageComments: IAdvertisementComment[];
  categoryComments: IAdvertisementComment[];
  descriptionComments: IAdvertisementComment[];
}
