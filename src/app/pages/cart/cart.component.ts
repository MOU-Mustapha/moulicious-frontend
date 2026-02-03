import { Component, OnDestroy, OnInit } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { CurrencyPipe } from '@angular/common';
import { PaginationComponent } from '../../shared/components/pagination/pagination.component';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { FacadeService } from '../../core/services/facade.service';
import { Subscription } from 'rxjs';
import { ICartProduct } from '../../core/models/cart';
import { IFavoriteFilterOptions } from '../../core/models/favoriteFilterOptions';
import { ICartProductsResponse } from '../../core/models/cartProductsResponse';
import { IRegisterResponse } from '../../core/models/registerResponse';
import confetti from 'canvas-confetti';

@Component({
  selector: 'app-cart',
  imports: [SharedModule, CurrencyPipe, PaginationComponent, RouterModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss',
})
export class CartComponent implements OnInit, OnDestroy {
  filterOptions: IFavoriteFilterOptions;
  subscription: Subscription;
  cartProducts: ICartProduct[];
  cartProductsCount: number;
  totalBeforeDiscount: number;
  totalAfterDiscount: number;
  constructor(
    private readonly facade: FacadeService,
    private readonly acRoute: ActivatedRoute,
    private readonly titleService: Title,
    private readonly router: Router
  ) {}
  ngOnInit(): void {
    this.titleService.setTitle('MOULICIOUS - Cart Products');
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
      this.getCartProducts();
    });
  }
  getCartProducts() {
    this.facade.productsService
      .getCartProducts(this.filterOptions)
      .subscribe((res: ICartProductsResponse) => {
        if (
          res.data.totalCount != 0 &&
          res.data.data.length == 0 &&
          this.filterOptions.pageNumber != 1
        ) {
          this.filterOptions.pageNumber--;
          this.filter();
          return;
        }
        this.cartProducts = res.data.data;
        if (res.data.data.length > 0) {
          this.totalBeforeDiscount = 0;
          this.totalAfterDiscount = 0;
          res.data.data.map((item: ICartProduct) => {
            this.totalBeforeDiscount +=
              item.product.originalPrice * item.quantity;
            this.totalAfterDiscount += item.product.newPrice * item.quantity;
          });
        }
        this.filterOptions.pageNumber = res.data.pageNumber;
        this.filterOptions.pageSize = res.data.pageSize;
        this.cartProductsCount = res.data.totalCount;
      });
  }
  deleteFromCart(itemId: number) {
    this.facade.productsService
      .deleteItemFromCart(itemId)
      .subscribe((res: IRegisterResponse) => {
        if (res.data) {
          this.facade.sharedService.actionSuccessfullyDone(
            'Product has been deleted from cart'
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
  launchFireWorks(duration = 5000) {
    const endTime = Date.now() + duration;
    const fire = () => {
      confetti({
        particleCount: 60,
        angle: this.random(0, 360),
        spread: this.random(60, 100),
        origin: {
          x: Math.random(),
          y: 0.1,
        },
        scalar: this.random(0.8, 1.2),
      });
    };
    const celebrationInterval = setInterval(() => {
      if (Date.now() > endTime) {
        clearInterval(celebrationInterval);
        return;
      }
      fire();
    }, 200);
  }
  random(min: number, max: number): number {
    return Math.random() * (max - min) + min;
  }
  checkout(): void {
    this.facade.productsService
      .checkout()
      .subscribe((res: IRegisterResponse) => {
        if (res.data) {
          this.router.navigate(['/products-advanced-search']);
          this.launchFireWorks();
          this.facade.dialogService.showDialog(
            'Success',
            "You've checked out – but there's always room for more!"
          );
        }
      });
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
