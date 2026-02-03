import { IProduct } from './product';

export interface ICartProduct {
  id: number;
  product: IProduct;
  wishListId: number;
  quantity: number;
}

export interface IAddCartProduct {
  productId: number;
  userId: number;
  quantity: number;
}
