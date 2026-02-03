import { formatDate, NgIf } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { TableModule } from 'primeng/table';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog/confirm-dialog.component';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { SharedModule } from '../../../../shared/shared.module';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';
import { ICommonFilterOptions } from '../../../../core/models/commonFilterOptions';
import { Subscription } from 'rxjs';
import { FacadeService } from '../../../../core/services/facade.service';
import { IBrand } from '../../../../core/models/brand';
import {
  IAddBrandResponse,
  IBrandManagementResponse,
} from '../../../../core/models/brandResponse';
import { Status } from '../../../../core/models/status';
import { PopoverModule } from 'primeng/popover';

@Component({
  selector: 'app-listing-brands',
  imports: [
    PaginationComponent,
    SharedModule,
    RouterModule,
    ConfirmDialogComponent,
    TableModule,
    NgIf,
    PopoverModule,
  ],
  templateUrl: './listing-brands.component.html',
  styleUrl: './listing-brands.component.scss',
})
export class ListingBrandsComponent implements OnInit, OnDestroy {
  filterOptions: ICommonFilterOptions;
  subscription: Subscription;
  brands: IBrand[];
  brandsCount: number;
  deletedBrand: IBrand;
  deleteMessage: string;
  statusEnum = Status;
  constructor(
    public readonly facade: FacadeService,
    private readonly acRoute: ActivatedRoute,
    private readonly router: Router
  ) {}
  ngOnInit(): void {
    window.scrollTo({ behavior: 'smooth', top: 0 });
    this.facade.dialogService.hideConfirm();
    this.getQueryParams();
  }
  getQueryParams(): void {
    this.subscription = this.acRoute.queryParamMap.subscribe((qParams) => {
      const filters: ICommonFilterOptions = {
        pageNumber: 1,
        pageSize: 10,
      };
      qParams.keys.forEach((key) => {
        const value = qParams.get(key);
        if (value) {
          if (key === 'searchKey' || key === 'orderBy') {
            (filters as any)[key as keyof ICommonFilterOptions] =
              value as string;
          } else {
            (filters as any)[key] = JSON.parse(value as string);
          }
        }
      });
      this.filterOptions = filters;
      this.getAllBrands();
    });
  }
  getAllBrands() {
    this.facade.brandsService
      .getBrands(this.filterOptions)
      .subscribe((res: IBrandManagementResponse) => {
        if (
          res.data.totalCount != 0 &&
          res.data.data.length == 0 &&
          this.filterOptions.pageNumber != 1
        ) {
          this.filterOptions.pageNumber--;
          this.filter();
          return;
        }
        this.brands = res.data.data;
        this.filterOptions.pageNumber = res.data.pageNumber;
        this.filterOptions.pageSize = res.data.pageSize;
        this.brandsCount = res.data.totalCount;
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
  deleteBrand() {
    this.facade.brandsService
      .deleteBrand(this.deletedBrand.id)
      .subscribe((res: IAddBrandResponse) => {
        if (res.data) {
          this.facade.dialogService.showDialog(
            'Success',
            'Brand has been deleted successfully'
          );
          this.getQueryParams();
        }
      });
  }
  showConfirmDialog(brand: IBrand) {
    this.deletedBrand = brand;
    this.deleteMessage = `Are you sure you want to delete '${this.deletedBrand.name}' ?`;
    this.facade.dialogService.showConfirm();
  }
  search() {
    this.filterOptions.pageNumber = 1;
    this.filter();
  }
  reset() {
    this.filterOptions = {
      pageNumber: 1,
      pageSize: 10,
    };
    this.filter();
  }
  sortingHead(key: any, direction: any) {
    this.filterOptions.orderBy = key;
    this.filterOptions.asc = direction;
    this.filterOptions.pageNumber = 1;
    this.filter();
  }
  submitForReview(userId: number) {
    this.facade.brandsService
      .submitForReview(userId)
      .subscribe((res: IAddBrandResponse) => {
        if (res.data) {
          this.facade.dialogService.showDialog(
            'Success',
            'Brand has been submitted for review successfully'
          );
          this.getQueryParams();
        }
      });
  }
  exportTable() {
    this.facade.brandsService.export().subscribe((res) => {
      const blob = new Blob([res], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      const date = formatDate(new Date(), 'yyyy-MM-dd HH:mm:ss', 'EN-US');
      link.download = `Brands_${date}.xlsx`;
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
