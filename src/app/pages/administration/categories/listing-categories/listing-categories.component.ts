import { formatDate, NgIf } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { TableModule } from 'primeng/table';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog/confirm-dialog.component';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { SharedModule } from '../../../../shared/shared.module';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';
import { ICommonFilterOptions } from '../../../../core/models/commonFilterOptions';
import { Subscription } from 'rxjs';
import { ICategory } from '../../../../core/models/category';
import { FacadeService } from '../../../../core/services/facade.service';
import {
  IAddCategoryResponse,
  ICategoryManagementResponse,
} from '../../../../core/models/categoryResponse';
import { Status } from '../../../../core/models/status';
import { PopoverModule } from 'primeng/popover';

@Component({
  selector: 'app-listing-categories',
  imports: [
    PaginationComponent,
    SharedModule,
    RouterModule,
    ConfirmDialogComponent,
    TableModule,
    NgIf,
    PopoverModule,
  ],
  templateUrl: './listing-categories.component.html',
  styleUrl: './listing-categories.component.scss',
})
export class ListingCategoriesComponent implements OnInit, OnDestroy {
  filterOptions: ICommonFilterOptions;
  subscription: Subscription;
  categories: ICategory[];
  categoriesCount: number;
  deletedCategory: ICategory;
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
      this.getAllCategories();
    });
  }
  getAllCategories() {
    this.facade.categoriesService
      .getCategories(this.filterOptions)
      .subscribe((res: ICategoryManagementResponse) => {
        if (
          res.data.totalCount != 0 &&
          res.data.data.length == 0 &&
          this.filterOptions.pageNumber != 1
        ) {
          this.filterOptions.pageNumber--;
          this.filter();
          return;
        }
        this.categories = res.data.data;
        this.filterOptions.pageNumber = res.data.pageNumber;
        this.filterOptions.pageSize = res.data.pageSize;
        this.categoriesCount = res.data.totalCount;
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
    this.facade.categoriesService
      .deleteCategory(this.deletedCategory.id)
      .subscribe((res: IAddCategoryResponse) => {
        if (res.data) {
          this.facade.dialogService.showDialog(
            'Success',
            'Category has been deleted successfully'
          );
          this.getQueryParams();
        }
      });
  }
  showConfirmDialog(category: ICategory) {
    this.deletedCategory = category;
    this.deleteMessage = `Are you sure you want to delete '${this.deletedCategory.name}' ?`;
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
    this.facade.categoriesService
      .submitForReview(userId)
      .subscribe((res: IAddCategoryResponse) => {
        if (res.data) {
          this.facade.dialogService.showDialog(
            'Success',
            'Category has been submitted for review successfully'
          );
          this.getQueryParams();
        }
      });
  }
  exportTable() {
    this.facade.categoriesService.export().subscribe((res) => {
      const blob = new Blob([res], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      const date = formatDate(new Date(), 'yyyy-MM-dd HH:mm:ss', 'EN-US');
      link.download = `Categories_${date}.xlsx`;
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
