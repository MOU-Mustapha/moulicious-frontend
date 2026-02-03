import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { FacadeService } from '../../core/services/facade.service';
import { IProductDetailsResponse } from '../../core/models/productDetailsResponse';
import { IProduct } from '../../core/models/product';
import { IProductsFilterOptions } from '../../core/models/productsFilterOptions';
import { IProductResponse } from '../../core/models/productResponse';
import { CurrencyPipe } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { RatingComponent } from '../../shared/components/rating/rating.component';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { IProductDetails } from '../../core/models/productDetails';
import {
  IAddProductReview,
  IProductReview,
} from '../../core/models/productReview';
import { FieldErrorComponent } from '../../shared/components/field-error/field-error.component';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormManage } from '../../core/helpers/formsManage';
import { IProductReviewResponse } from '../../core/models/productReviewResponse';
import { IAddFavoriteProduct } from '../../core/models/favoriteProduct';
import { IRegisterResponse } from '../../core/models/registerResponse';
import { IAddCartProduct } from '../../core/models/cart';

@Component({
  selector: 'app-product-details',
  imports: [
    SharedModule,
    CurrencyPipe,
    RatingComponent,
    ProductCardComponent,
    FieldErrorComponent,
  ],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss',
})
export class ProductDetailsComponent extends FormManage implements OnInit {
  productId: number;
  productDetails: IProductDetails;
  productReviews: IProductReview[];
  relatedProducts: IProduct[];
  amountCounter: number = 1;
  rating: number = 1;
  review: string;
  reviewForm: FormGroup;
  loggedInUserId: number;
  constructor(
    private readonly titleService: Title,
    private readonly acRoute: ActivatedRoute,
    public readonly facade: FacadeService,
    private readonly router: Router,
    private readonly fb: FormBuilder
  ) {
    super();
  }
  subscription: Subscription;
  ngOnInit(): void {
    this.initForm();
    this.loggedInUserId = this.facade.authService?.getUser()?.userId;
    this.subscription = this.acRoute.queryParamMap.subscribe((qParams: any) => {
      window.scrollTo({ behavior: 'smooth', top: 0 });
      this.productId = +qParams.params['productId'];
      this.getProductDetails();
    });
  }
  initForm() {
    this.reviewForm = this.fb.group({
      rating: [null],
      review: [null, [Validators.required]],
    });
    this.setForm(this.reviewForm);
  }
  scrollToSection(elementId: string) {
    requestAnimationFrame(() => {
      document.getElementById(elementId)?.scrollIntoView({
        behavior: 'smooth',
      });
    });
  }
  addToFavorite() {
    if (!this.facade.authService.checkLogin()) return;
    const model: IAddFavoriteProduct = {
      productId: this.productId,
      userId: this.facade.authService.getUser().userId,
    };
    this.facade.productsService
      .AddProductToFavorite(model)
      .subscribe((res: IRegisterResponse) => {
        if (res.data) {
          this.facade.sharedService.actionSuccessfullyDone(
            'Product has been added to favorite'
          );
        }
      });
  }
  addToCart() {
    if (!this.facade.authService.checkLogin()) return;
    if (this.amountCounter > this.productDetails.stockQuantity) {
      this.facade.sharedService.warning('No available quantity');
      return;
    }
    const model: IAddCartProduct = {
      productId: this.productId,
      userId: this.facade.authService.getUser().userId,
      quantity: this.amountCounter,
    };
    this.facade.productsService
      .AddProductToCart(model)
      .subscribe((res: IRegisterResponse) => {
        if (res.data) {
          this.productDetails.stockQuantity -= this.amountCounter;
          if (this.productDetails.stockQuantity == 0) {
            this.productDetails.inStock = false;
          }
          this.facade.sharedService.actionSuccessfullyDone(
            'Product has been added to cart'
          );
        }
      });
  }
  submitReview() {
    if (!this.facade.authService.checkLogin()) return;
    if (this.isFormValid) {
      const model: IAddProductReview = {
        rating: this.rating,
        review: this.FormValue.review,
      };
      this.facade.productsService
        .reviewProduct(this.productId, model)
        .subscribe((res: IProductReviewResponse) => {
          if (res.isSuccess) {
            this.facade.sharedService.actionSuccessfullyDone(
              'Review has been added successfully'
            );
            const review: IProductReview = {
              id: res.data.id,
              rating: model.rating,
              review: model.review,
              userId: this.facade.authService.getUser().userId,
              userName: this.facade.authService.getUser().userName,
            };
            this.productReviews.unshift(review);
            document
              .getElementById('reviews')
              ?.scrollTo({ behavior: 'smooth', top: 0 });
            this.scrollToSection('rate');
            this.reviewForm.controls['review'].reset();
            this.rating = 1;
            this.reviewForm.controls['rating'].setValue(this.rating);
          }
        });
    }
  }
  deleteReview(reviewId: number, index: number) {
    this.facade.productsService
      .deleteReview(reviewId)
      .subscribe((res: IRegisterResponse) => {
        if (res.data) {
          this.productReviews.splice(index, 1);
          this.facade.sharedService.actionSuccessfullyDone(
            'Review has been deleted successfully'
          );
        }
      });
  }
  getProductDetails() {
    this.facade.productsService.getDetails(this.productId).subscribe({
      next: (res: IProductDetailsResponse) => {
        this.getRelatedProducts(res.data.categoryId);
        this.titleService.setTitle(`MOULICIOUS - ${res.data.name} Details`);
        this.productDetails = res.data;
        this.productReviews = res.data.productReviews;
      },
      error: () => {
        this.router.navigate(['/']);
      },
    });
  }
  getRelatedProducts(categoryId: number) {
    const productFilters: IProductsFilterOptions = {
      pageNumber: 1,
      pageSize: 4,
      categoryIds: [categoryId.toString()],
    };
    this.facade.productsService
      .getAllProducts(productFilters)
      .subscribe((res: IProductResponse) => {
        const filteredProducts: IProduct[] = res.data.data.filter(
          (product: IProduct) => product.id != this.productId
        );
        if (filteredProducts.length > 3) {
          this.relatedProducts = filteredProducts.slice(0, 3);
          return;
        }
        this.relatedProducts = filteredProducts;
      });
  }
  onChangeAmount(event: Event) {
    const input = event.target as HTMLInputElement;
    if (+input.value == 0) {
      this.amountCounter = 1;
    }
  }
  amountAdd() {
    if (this.amountCounter < this.productDetails.stockQuantity)
      this.amountCounter += 1;
  }
  amountMinus() {
    if (this.amountCounter != 1) this.amountCounter -= 1;
  }
}
