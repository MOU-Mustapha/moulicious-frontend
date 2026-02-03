import { Component, OnDestroy, OnInit } from '@angular/core';
import { PaginationComponent } from '../../shared/components/pagination/pagination.component';
import { SortHeaderComponent } from '../../shared/components/sort-header/sort-header.component';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { IProductsFilterOptions } from '../../core/models/productsFilterOptions';
import { Subscription } from 'rxjs';
import { IProduct } from '../../core/models/product';
import { ActivatedRoute, Router } from '@angular/router';
import { FacadeService } from '../../core/services/facade.service';
import { IProductResponse } from '../../core/models/productResponse';
import { IBrand } from '../../core/models/brand';
import { Title } from '@angular/platform-browser';
import { IAddBrandResponse } from '../../core/models/brandResponse';

@Component({
  selector: 'app-products-by-brand',
  imports: [PaginationComponent, SortHeaderComponent, ProductCardComponent],
  templateUrl: './products-by-brand.component.html',
  styleUrl: './products-by-brand.component.scss',
})
export class ProductsByBrandComponent implements OnInit, OnDestroy {
  filterOptions: IProductsFilterOptions;
  subscription: Subscription;
  products: IProduct[];
  productsCount: number;
  brandDetails: IBrand;
  constructor(
    private readonly acRoute: ActivatedRoute,
    private readonly facade: FacadeService,
    private readonly router: Router,
    private readonly titleService: Title
  ) {}
  ngOnInit(): void {
    window.scrollTo({ behavior: 'smooth', top: 0 });
    this.getQueryParams();
  }
  getQueryParams(): void {
    this.subscription = this.acRoute.queryParamMap.subscribe((qParams) => {
      const filters: IProductsFilterOptions = {
        pageNumber: 1,
        pageSize: 9,
        brandIds: [],
      };
      qParams.keys.forEach((key) => {
        let value;
        if (key === 'brandIds') {
          value = qParams.getAll(key);
        } else {
          value = qParams.get(key);
        }
        if (value) {
          if (
            key === 'orderBy' ||
            key === 'orderLabel' ||
            key === 'searchKey'
          ) {
            (filters as any)[key as keyof IProductsFilterOptions] =
              value as string;
          } else if (key === 'brandIds') {
            (filters as any)[key as keyof IProductsFilterOptions] = value;
          } else {
            (filters as any)[key] = JSON.parse(value as string);
          }
        }
      });
      this.filterOptions = filters;
      this.getBrandDetails();
      this.getProducts();
    });
  }
  getProducts() {
    this.facade.productsService
      .getAllProducts(this.filterOptions)
      .subscribe((res: IProductResponse) => {
        this.products = res.data.data;
        this.filterOptions.pageNumber = res.data.pageNumber;
        this.filterOptions.pageSize = res.data.pageSize;
        this.productsCount = res.data.totalCount;
      });
  }
  getBrandDetails() {
    this.facade.brandsService
      .getBrandById(Number(this.filterOptions.brandIds))
      .subscribe({
        next: (res: IAddBrandResponse) => {
          this.titleService.setTitle(`MOULICIOUS - ${res.data.name} Products`);
          this.brandDetails = res.data;
        },
        error: () => {
          this.router.navigate(['/']);
        },
      });
  }
  filter() {
    this.router.navigate([], {
      queryParams: { ...this.filterOptions },
    });
  }
  onSortingChange(sortOptions: any) {
    if (sortOptions == null) {
      this.filterOptions = {
        brandIds: this.filterOptions.brandIds,
        pageNumber: 1,
        pageSize: 9,
      };
      this.filter();
      return;
    }
    this.filterOptions = {
      ...this.filterOptions,
      ...sortOptions,
    };
    this.filter();
  }
  onPageChange(page: number) {
    this.filterOptions.pageNumber = page;
    this.filter();
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
