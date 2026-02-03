import { Injectable } from '@angular/core';
import { HttpClientService } from '../../../http-configuration/http/http-client.service';
import { IProductsFilterOptions } from '../../models/productsFilterOptions';
import { Observable } from 'rxjs';
import {
  IAddProductResponse,
  IProductResponse,
} from '../../models/productResponse';
import {
  IProductDetailsAdminResponse,
  IProductDetailsResponse,
} from '../../models/productDetailsResponse';
import { IAddProductReview } from '../../models/productReview';
import { IProductReviewResponse } from '../../models/productReviewResponse';
import { IRegisterResponse } from '../../models/registerResponse';
import { IAddFavoriteProduct } from '../../models/favoriteProduct';
import { IFavoriteFilterOptions } from '../../models/favoriteFilterOptions';
import { IFavoriteProductsResponse } from '../../models/favoriteProductsResponse';
import { IAddCartProduct } from '../../models/cart';
import { ICartProductsResponse } from '../../models/cartProductsResponse';
import { IRejectProduct } from '../../models/reject';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  constructor(private readonly http: HttpClientService) {}
  getAllProducts(
    qParams: IProductsFilterOptions
  ): Observable<IProductResponse> {
    return this.http.get<IProductResponse>('/api/Products/GetAll', qParams);
  }
  getAllProductsAdmin(
    qParams: IProductsFilterOptions
  ): Observable<IProductResponse> {
    return this.http.get<IProductResponse>(
      '/api/Products/GetAllAdmin',
      qParams
    );
  }
  searchProducts(searchKey: string): Observable<IProductResponse> {
    return this.http.get<IProductResponse>('/api/Products/GetAll', {
      pageNumber: 1,
      pageSize: 20,
      searchKey,
    });
  }
  getDetails(productId: number): Observable<IProductDetailsResponse> {
    return this.http.get<IProductDetailsResponse>('/api/Products/GetById', {
      id: productId,
    });
  }
  reviewProduct(
    productId: number,
    body: IAddProductReview
  ): Observable<IProductReviewResponse> {
    return this.http.put<IProductReviewResponse>(
      body,
      `/api/Products/ReviewProduct/${productId}`
    );
  }
  deleteReview(id: number): Observable<IRegisterResponse> {
    return this.http.delete<IRegisterResponse>(
      {},
      `/api/Products/DeleteReview/${id}`
    );
  }
  AddProductToFavorite(
    body: IAddFavoriteProduct
  ): Observable<IRegisterResponse> {
    return this.http.post<IRegisterResponse>(
      body,
      '/api/WishList/AddToWishList'
    );
  }
  AddProductToCart(body: IAddCartProduct): Observable<IRegisterResponse> {
    return this.http.post<IRegisterResponse>(body, '/api/Cart/AddToCart');
  }
  getFavoriteProducts(
    qParams: IFavoriteFilterOptions
  ): Observable<IFavoriteProductsResponse> {
    return this.http.get<IFavoriteProductsResponse>(
      '/api/WishList/GetWishListProducts',
      qParams
    );
  }
  getCartProducts(
    qParams: IFavoriteFilterOptions
  ): Observable<ICartProductsResponse> {
    return this.http.get<ICartProductsResponse>(
      '/api/Cart/GetCartProducts',
      qParams
    );
  }
  deleteItemFromFavorite(id: number): Observable<IRegisterResponse> {
    return this.http.delete<IRegisterResponse>(
      {},
      `/api/WishList/DeleteFromWishList/${id}`
    );
  }
  deleteItemFromCart(id: number): Observable<IRegisterResponse> {
    return this.http.delete<IRegisterResponse>(
      {},
      `/api/Cart/DeleteFromCart/${id}`
    );
  }
  checkout(): Observable<IRegisterResponse> {
    return this.http.get<IRegisterResponse>('/api/Cart/Checkout');
  }
  deleteProduct(id: number): Observable<IAddProductResponse> {
    return this.http.delete<IAddProductResponse>(
      {},
      `/api/Products/Delete/${id}`
    );
  }
  createProduct(body: FormData): Observable<IAddProductResponse> {
    return this.http.post<IAddProductResponse>(body, '/api/Products/Create');
  }
  updateProduct(id: number, body: FormData): Observable<IAddProductResponse> {
    return this.http.put<IAddProductResponse>(
      body,
      `/api/Products/Update/${id}`
    );
  }
  getProductByIdAdmin(id: number): Observable<IProductDetailsAdminResponse> {
    return this.http.get<IProductDetailsAdminResponse>(
      '/api/Products/GetByIdAdmin',
      {
        id,
      }
    );
  }
  submitForReview(id: number): Observable<IAddProductResponse> {
    return this.http.put<IAddProductResponse>(
      {},
      `/api/Products/SubmitForReview/${id}`
    );
  }
  approveProduct(id: number): Observable<IAddProductResponse> {
    return this.http.put<IAddProductResponse>(
      {},
      `/api/Products/Approve/${id}`
    );
  }
  rejectProduct(
    id: number,
    body: IRejectProduct
  ): Observable<IAddProductResponse> {
    return this.http.put<IAddProductResponse>(
      body,
      `/api/Products/Reject/${id}`
    );
  }
  export() {
    return this.http.getExport('/api/Products/Export');
  }
}
