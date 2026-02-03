export interface IProductReview {
  id: number;
  rating: number;
  review: string;
  userId: number;
  userName: string;
}

export interface IAddProductReview {
  rating: number;
  review: string;
}
