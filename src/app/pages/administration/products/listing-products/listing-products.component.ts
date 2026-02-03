import { Component, OnDestroy, OnInit } from '@angular/core';
import { IProductsFilterOptions } from '../../../../core/models/productsFilterOptions';
import { Subscription } from 'rxjs';
import { IProduct } from '../../../../core/models/product';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FacadeService } from '../../../../core/services/facade.service';
import {
  IAddProductResponse,
  IProductResponse,
} from '../../../../core/models/productResponse';
import { CurrencyPipe, formatDate, NgIf } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog/confirm-dialog.component';
import { SharedModule } from '../../../../shared/shared.module';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';
import { IBrandResponse } from '../../../../core/models/brandResponse';
import { IBrand } from '../../../../core/models/brand';
import { ICategoryResponse } from '../../../../core/models/categoryResponse';
import { ICategory } from '../../../../core/models/category';
import { PopoverModule } from 'primeng/popover';
import { Status } from '../../../../core/models/status';

@Component({
  selector: 'app-listing-products',
  imports: [
    PaginationComponent,
    SharedModule,
    RouterModule,
    ConfirmDialogComponent,
    TableModule,
    NgIf,
    CurrencyPipe,
    PopoverModule,
  ],
  templateUrl: './listing-products.component.html',
  styleUrl: './listing-products.component.scss',
})
export class ListingProductsComponent implements OnInit, OnDestroy {
  filterOptions: IProductsFilterOptions;
  subscription: Subscription;
  products: IProduct[];
  productsCount: number;
  deletedProduct: IProduct;
  deleteMessage: string;
  brands: IBrand[];
  categories: ICategory[];
  selectedCategoryId: any;
  selectedBrandId: any;
  statusEnum = Status;
  constructor(
    public readonly facade: FacadeService,
    private readonly acRoute: ActivatedRoute,
    private readonly router: Router
  ) {}
  ngOnInit(): void {
    window.scrollTo({ behavior: 'smooth', top: 0 });
    this.facade.dialogService.hideConfirm();
    this.getAllCategories();
    this.getAllBrands();
    this.getQueryParams();
  }
  getQueryParams(): void {
    this.subscription = this.acRoute.queryParamMap.subscribe((qParams) => {
      const filters: IProductsFilterOptions = {
        pageNumber: 1,
        pageSize: 10,
        categoryIds: [],
        brandIds: [],
      };
      qParams.keys.forEach((key) => {
        const value = qParams.get(key);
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
            this.selectedCategoryId = +value;
          } else if (key === 'brandIds') {
            (filters as any)[key as keyof IProductsFilterOptions] = value;
            this.selectedBrandId = +value;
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
      .getAllProductsAdmin(this.filterOptions)
      .subscribe((res: IProductResponse) => {
        if (
          res.data.totalCount != 0 &&
          res.data.data.length == 0 &&
          this.filterOptions.pageNumber != 1
        ) {
          this.filterOptions.pageNumber--;
          this.filter();
          return;
        }
        this.products = res.data.data;
        this.filterOptions.pageNumber = res.data.pageNumber;
        this.filterOptions.pageSize = res.data.pageSize;
        this.productsCount = res.data.totalCount;
      });
  }
  getAllBrands() {
    this.facade.sharedService
      .getAllBrands()
      .subscribe((res: IBrandResponse) => {
        this.brands = res.data;
      });
  }
  getAllCategories() {
    this.facade.sharedService
      .getAllCategories()
      .subscribe((res: ICategoryResponse) => {
        this.categories = res.data;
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
  deleteProduct() {
    this.facade.productsService
      .deleteProduct(this.deletedProduct.id)
      .subscribe((res: IAddProductResponse) => {
        if (res.data) {
          this.facade.dialogService.showDialog(
            'Success',
            'Product has been deleted successfully'
          );
          this.getQueryParams();
        }
      });
  }
  showConfirmDialog(product: IProduct) {
    this.deletedProduct = product;
    this.deleteMessage = `Are you sure you want to delete '${this.deletedProduct.name}' ?`;
    this.facade.dialogService.showConfirm();
  }
  search() {
    this.filterOptions.pageNumber = 1;
    if (this.selectedCategoryId) {
      this.filterOptions.categoryIds = [this.selectedCategoryId];
    }
    if (this.selectedBrandId) {
      this.filterOptions.brandIds = [this.selectedBrandId];
    }
    this.filter();
  }
  reset() {
    this.filterOptions = {
      pageNumber: 1,
      pageSize: 10,
    };
    this.selectedCategoryId = null;
    this.selectedBrandId = null;
    this.filter();
  }
  sortingHead(key: any, direction: any) {
    this.filterOptions.orderBy = key;
    this.filterOptions.asc = direction;
    this.filterOptions.pageNumber = 1;
    this.filter();
  }
  submitForReview(userId: number) {
    this.facade.productsService
      .submitForReview(userId)
      .subscribe((res: IAddProductResponse) => {
        if (res.data) {
          this.facade.dialogService.showDialog(
            'Success',
            'Product has been submitted for review successfully'
          );
          this.getQueryParams();
        }
      });
  }
  exportTable() {
    this.facade.productsService.export().subscribe((res) => {
      const blob = new Blob([res], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      const date = formatDate(new Date(), 'yyyy-MM-dd HH:mm:ss', 'EN-US');
      link.download = `Products_${date}.xlsx`;
      link.click();
      window.URL.revokeObjectURL(link.href);
    });
  }
  filterWithStatus(status: number) {
    this.filterOptions.status = status;
    this.filterOptions.pageNumber = 1;
    this.filter();
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
