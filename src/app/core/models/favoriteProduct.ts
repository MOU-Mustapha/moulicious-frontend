import { IProduct } from './product';

export interface IFavoriteProduct {
  id: number;
  product: IProduct;
  wishListId: number;
  amountCounter: number;
}

export interface IAddFavoriteProduct {
  productId: number;
  userId: number;
}
