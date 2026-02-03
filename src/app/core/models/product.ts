export interface IProduct {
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
  status: string;
}
