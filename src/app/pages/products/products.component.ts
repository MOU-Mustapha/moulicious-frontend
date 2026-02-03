import { Component, OnDestroy, OnInit } from '@angular/core';
import { PaginationComponent } from '../../shared/components/pagination/pagination.component';
import { IProductsFilterOptions } from '../../core/models/productsFilterOptions';
import { Subscription } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { IProduct } from '../../core/models/product';
import { FacadeService } from '../../core/services/facade.service';
import { IProductResponse } from '../../core/models/productResponse';
import { FiltersComponent } from './filters/filters.component';
import { SortHeaderComponent } from '../../shared/components/sort-header/sort-header.component';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-products',
  imports: [
    PaginationComponent,
    FiltersComponent,
    SortHeaderComponent,
    ProductCardComponent,
  ],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
})
export class ProductsComponent implements OnInit, OnDestroy {
  filterOptions: IProductsFilterOptions;
  subscription: Subscription;
  products: IProduct[];
  productsCount: number;
  constructor(
    private readonly acRoute: ActivatedRoute,
    private readonly facade: FacadeService,
    private readonly router: Router,
    private readonly titleService: Title
  ) {}
  ngOnInit(): void {
    this.titleService.setTitle('MOULICIOUS - Products Search');
    window.scrollTo({ behavior: 'smooth', top: 0 });
    this.getQueryParams();
  }
  getQueryParams(): void {
    this.subscription = this.acRoute.queryParamMap.subscribe((qParams) => {
      const filters: IProductsFilterOptions = {
        pageNumber: 1,
        pageSize: 9,
        categoryIds: [],
        brandIds: [],
        ratings: [],
      };
      qParams.keys.forEach((key) => {
        let value;
        if (key === 'categoryIds' || key === 'brandIds' || key === 'ratings') {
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
          } else if (
            key === 'categoryIds' ||
            key === 'brandIds' ||
            key === 'ratings'
          ) {
            (filters as any)[key as keyof IProductsFilterOptions] = value;
          } else {
            (filters as any)[key] = JSON.parse(value as string);
          }
        }
      });
      this.filterOptions = filters;
      this.getAllProducts();
    });
  }
  getAllProducts() {
    this.facade.productsService
      .getAllProducts(this.filterOptions)
      .subscribe((res: IProductResponse) => {
        this.products = res.data.data;
        this.filterOptions.pageNumber = res.data.pageNumber;
        this.filterOptions.pageSize = res.data.pageSize;
        this.productsCount = res.data.totalCount;
      });
  }
  onChangeFilters(selectedFilters: any) {
    this.filterOptions = {
      ...this.filterOptions,
      ...selectedFilters,
    };
    this.filter();
  }
  filter() {
    this.router.navigate([], {
      queryParams: { ...this.filterOptions, _refresh: Date.now() },
    });
  }
  onSortingChange(sortOptions: any) {
    if (sortOptions == null) {
      this.filterOptions = {
        pageNumber: 1,
        pageSize: 9,
      };
      this.filter();
      return;
    }
    this.filterOptions.pageNumber = 1;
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
