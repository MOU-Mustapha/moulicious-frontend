import { IProductReview } from './productReview';

export interface IProductReviewResponse {
  message: string;
  isSuccess: boolean;
  data: IProductReview;
}
