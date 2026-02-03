import { IProductReview } from './productReview';

export interface IProductDetails {
  id: number;
  name: string;
  description: string;
  image: string;
  originalPrice: number;
  newPrice: number;
  isOnDiscount: boolean;
  stockQuantity: number;
  averageRating: number;
  totalReviews: number;
  inStock: boolean;
  categoryId: number;
  categoryName: string;
  brandId: number;
  brandName: string;
  productReviews: IProductReview[];
  userId: number;
  modifiedDate: Date;
}

export interface IProductComment {
  id: number;
  modifiedDate: Date;
  userId: number;
  userName: string;
  productId: number;
  comment: string;
}

export interface IProductDetailsAdmin {
  id: number;
  name: string;
  description: string;
  image: string;
  originalPrice: number;
  newPrice: number;
  isOnDiscount: boolean;
  averageRating: number;
  totalReviews: number;
  inStock: boolean;
  categoryId: number;
  categoryName: string;
  brandId: number;
  brandName: string;
  stockQuantity: number;
  modifiedDate: Date;
  discountPercentage: number;
  discountAmount: number;
  userId: number;
  userName: string;
  status: number;
  overallComment: string;
  nameComments: IProductComment[];
  imageComments: IProductComment[];
  descriptionComments: IProductComment[];
  priceComments: IProductComment[];
  discountPercentageComments: IProductComment[];
  discountAmountComments: IProductComment[];
  stockQuantityComments: IProductComment[];
  categoryComments: IProductComment[];
  brandComments: IProductComment[];
}
