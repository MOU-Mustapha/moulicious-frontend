import { Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { IProduct } from '../../../core/models/product';
import { RatingComponent } from '../rating/rating.component';
import { CurrencyPipe } from '@angular/common';
import { SharedModule } from '../../shared.module';
import { RouterModule } from '@angular/router';
import { FacadeService } from '../../../core/services/facade.service';
import { IAddFavoriteProduct } from '../../../core/models/favoriteProduct';
import { IRegisterResponse } from '../../../core/models/registerResponse';
import { IAddCartProduct } from '../../../core/models/cart';

@Component({
  selector: 'app-product-card',
  imports: [
    SharedModule,
    MatCardModule,
    RatingComponent,
    CurrencyPipe,
    RouterModule,
  ],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss',
})
export class ProductCardComponent {
  constructor(private readonly facade: FacadeService) {}
  @Input() product: IProduct;
  addToFavorite() {
    if (!this.facade.authService.checkLogin()) return;
    const model: IAddFavoriteProduct = {
      productId: this.product.id,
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
    const model: IAddCartProduct = {
      productId: this.product.id,
      userId: this.facade.authService.getUser().userId,
      quantity: 1,
    };
    this.facade.productsService
      .AddProductToCart(model)
      .subscribe((res: IRegisterResponse) => {
        if (res.data) {
          this.facade.sharedService.actionSuccessfullyDone(
            'Product has been added to cart'
          );
          this.product.stockQuantity -= 1;
          if (this.product.stockQuantity == 0) {
            this.product.inStock = false;
          }
        }
      });
  }
}
