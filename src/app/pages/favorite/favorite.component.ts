import { Component, OnDestroy, OnInit } from '@angular/core';
import { FacadeService } from '../../core/services/facade.service';
import { Subscription } from 'rxjs';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { IFavoriteFilterOptions } from '../../core/models/favoriteFilterOptions';
import { IFavoriteProductsResponse } from '../../core/models/favoriteProductsResponse';
import { Title } from '@angular/platform-browser';
import { CurrencyPipe } from '@angular/common';
import { RatingComponent } from '../../shared/components/rating/rating.component';
import { SharedModule } from '../../shared/shared.module';
import { IFavoriteProduct } from '../../core/models/favoriteProduct';
import { PaginationComponent } from '../../shared/components/pagination/pagination.component';
import { IRegisterResponse } from '../../core/models/registerResponse';
import { IAddCartProduct } from '../../core/models/cart';

@Component({
  selector: 'app-favorite',
  imports: [
    SharedModule,
    CurrencyPipe,
    RatingComponent,
    PaginationComponent,
    RouterModule,
  ],
  templateUrl: './favorite.component.html',
  styleUrl: './favorite.component.scss',
})
export class FavoriteComponent implements OnInit, OnDestroy {
  filterOptions: IFavoriteFilterOptions;
  subscription: Subscription;
  favoriteProducts: IFavoriteProduct[];
  favoriteProductsCount: number;
  constructor(
    private readonly facade: FacadeService,
    private readonly acRoute: ActivatedRoute,
    private readonly titleService: Title,
    private readonly router: Router
  ) {}
  ngOnInit(): void {
    this.titleService.setTitle('MOULICIOUS - Favorite Products');
    window.scrollTo({ behavior: 'smooth', top: 0 });
    this.getQueryParams();
  }
  getQueryParams(): void {
    this.subscription = this.acRoute.queryParamMap.subscribe((qParams) => {
      const filters: IFavoriteFilterOptions = {
        pageNumber: 1,
        pageSize: 4,
      };
      qParams.keys.forEach((key) => {
        const value = qParams.get(key);
        if (value) {
          (filters as any)[key] = JSON.parse(value as string);
        }
      });
      this.filterOptions = filters;
      this.getFavoriteProducts();
    });
  }
  getFavoriteProducts() {
    this.facade.productsService
      .getFavoriteProducts(this.filterOptions)
      .subscribe((res: IFavoriteProductsResponse) => {
        if (
          res.data.totalCount != 0 &&
          res.data.data.length == 0 &&
          this.filterOptions.pageNumber != 1
        ) {
          this.filterOptions.pageNumber--;
          this.filter();
          return;
        }
        this.favoriteProducts = res.data.data.map((x) => {
          return {
            ...x,
            amountCounter: 1,
          };
        });
        this.filterOptions.pageNumber = res.data.pageNumber;
        this.filterOptions.pageSize = res.data.pageSize;
        this.favoriteProductsCount = res.data.totalCount;
      });
  }
  onChangeAmount(event: Event, index: number) {
    const input = event.target as HTMLInputElement;
    if (+input.value == 0) {
      this.favoriteProducts[index].amountCounter = 1;
    }
  }
  amountAdd(index: number) {
    if (
      this.favoriteProducts[index].amountCounter <
      this.favoriteProducts[index].product.stockQuantity
    )
      this.favoriteProducts[index].amountCounter += 1;
  }
  amountMinus(index: number) {
    if (this.favoriteProducts[index].amountCounter != 1)
      this.favoriteProducts[index].amountCounter -= 1;
  }
  addToCart(productId: number, quantity: number, index: number) {
    if (quantity > this.favoriteProducts[index].product.stockQuantity) {
      this.facade.sharedService.warning('No available quantity');
      return;
    }
    const model: IAddCartProduct = {
      productId: productId,
      userId: this.facade.authService.getUser().userId,
      quantity: quantity,
    };
    this.facade.productsService
      .AddProductToCart(model)
      .subscribe((res: IRegisterResponse) => {
        if (res.data) {
          this.favoriteProducts[index].product.stockQuantity -= quantity;
          if (this.favoriteProducts[index].product.stockQuantity == 0) {
            this.favoriteProducts[index].product.inStock = false;
          }
          this.facade.sharedService.actionSuccessfullyDone(
            'Product has been added to cart'
          );
        }
      });
  }
  deleteFromFavorite(itemId: number) {
    this.facade.productsService
      .deleteItemFromFavorite(itemId)
      .subscribe((res: IRegisterResponse) => {
        if (res.data) {
          this.facade.sharedService.actionSuccessfullyDone(
            'Product has been deleted from favorite'
          );
          this.filter();
        }
      });
  }
  filter() {
    this.router.navigate([], {
      queryParams: { ...this.filterOptions },
    });
  }
  onPageChange(page: number) {
    this.filterOptions.pageNumber = page;
    this.filter();
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
