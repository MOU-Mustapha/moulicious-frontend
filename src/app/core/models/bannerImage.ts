export interface IBannerImage {
  id: number;
  image: string;
  modifiedDate: Date;
  userId: number;
  userName: string;
  status: number;
}

export interface IBannerComment {
  id: number;
  modifiedDate: Date;
  userId: number;
  userName: string;
  bannerImageId: number;
  comment: string;
}

export interface IBannerDetails {
  id: number;
  image: string;
  modifiedDate: Date;
  userId: number;
  userName: string;
  status: number;
  overallComment: string;
  imageComments: IBannerComment[];
}
