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
import { ICategory } from '../../core/models/category';
import { Title } from '@angular/platform-browser';
import { IAddCategoryResponse } from '../../core/models/categoryResponse';

@Component({
  selector: 'app-products-by-category',
  imports: [PaginationComponent, SortHeaderComponent, ProductCardComponent],
  templateUrl: './products-by-category.component.html',
  styleUrl: './products-by-category.component.scss',
})
export class ProductsByCategoryComponent implements OnInit, OnDestroy {
  filterOptions: IProductsFilterOptions;
  subscription: Subscription;
  products: IProduct[];
  productsCount: number;
  categoryDetails: ICategory;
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
        categoryIds: [],
      };
      qParams.keys.forEach((key) => {
        let value;
        if (key === 'categoryIds') {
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
          } else if (key === 'categoryIds') {
            (filters as any)[key as keyof IProductsFilterOptions] = value;
          } else {
            (filters as any)[key] = JSON.parse(value as string);
          }
        }
      });
      this.filterOptions = filters;
      this.getCategoryDetails();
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
  getCategoryDetails() {
    this.facade.categoriesService
      .getCategoryById(Number(this.filterOptions.categoryIds))
      .subscribe({
        next: (res: IAddCategoryResponse) => {
          this.titleService.setTitle(`MOULICIOUS - ${res.data.name} Products`);
          this.categoryDetails = res.data;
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
        categoryIds: this.filterOptions.categoryIds,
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
