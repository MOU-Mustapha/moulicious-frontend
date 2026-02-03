export interface IRejectRole {
  overallComment: string;
  nameComment: string;
}

export interface IRejectUser {
  overallComment: string;
  nameComment: string;
  emailComment: string;
  roleComment: string;
}

export interface IRejectBrand {
  overallComment: string;
  nameComment: string;
  imageComment: string;
}

export interface IRejectCategory {
  overallComment: string;
  nameComment: string;
  imageComment: string;
}

export interface IRejectProduct {
  overallComment: string;
  nameComment: string;
  imageComment: string;
  descriptionComment: string;
  priceComment: string;
  discountPercentageComment: string;
  discountAmountComment: string;
  stockQuantityComment: string;
  categoryComment: string;
  brandComment: string;
}

export interface IRejectBanner {
  overallComment: string;
  imageComment: string;
}

export interface IRejectAdvertisement {
  overallComment: string;
  imageComment: string;
  categoryComment: string;
  descriptionComment: string;
}
