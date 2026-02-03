import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { IBannerImage } from '../../../../core/models/bannerImage';
import { FacadeService } from '../../../../core/services/facade.service';
import {
  IAddBannerResponse,
  IBannerManagementResponse,
} from '../../../../core/models/bannerImageResponse';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { SharedModule } from '../../../../shared/shared.module';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog/confirm-dialog.component';
import { ICommonFilterOptions } from '../../../../core/models/commonFilterOptions';
import { Subscription } from 'rxjs';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';
import { Status } from '../../../../core/models/status';
import { formatDate } from '@angular/common';
import { PopoverModule } from 'primeng/popover';

@Component({
  selector: 'app-listing-banners',
  imports: [
    SharedModule,
    RouterModule,
    ConfirmDialogComponent,
    PaginationComponent,
    PopoverModule,
  ],
  templateUrl: './listing-banners.component.html',
  styleUrl: './listing-banners.component.scss',
})
export class ListingBannersComponent implements OnInit, OnDestroy {
  filterOptions: ICommonFilterOptions;
  subscription: Subscription;
  bannerImages: IBannerImage[];
  bannersCount: number;
  deletedBannerId: number;
  deleteMessage: string;
  showBannerImage = false;
  selectedBannerToView: IBannerImage;
  statusEnum = Status;
  activeBannerMenu: any;
  constructor(
    public readonly facade: FacadeService,
    private readonly acRoute: ActivatedRoute,
    private readonly router: Router
  ) {}
  ngOnInit(): void {
    window.scrollTo({ behavior: 'smooth', top: 0 });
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
          (filters as any)[key] = JSON.parse(value as string);
        }
      });
      this.filterOptions = filters;
      this.getAllBannerImages();
    });
  }
  getAllBannerImages() {
    this.facade.bannersService
      .getBanners(this.filterOptions)
      .subscribe((res: IBannerManagementResponse) => {
        if (
          res.data.totalCount != 0 &&
          res.data.data.length == 0 &&
          this.filterOptions.pageNumber != 1
        ) {
          this.filterOptions.pageNumber--;
          this.filter();
          return;
        }
        this.bannerImages = res.data.data;
        this.filterOptions.pageNumber = res.data.pageNumber;
        this.filterOptions.pageSize = res.data.pageSize;
        this.bannersCount = res.data.totalCount;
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
  reset() {
    this.filterOptions = {
      pageNumber: 1,
      pageSize: 10,
    };
    this.filter();
  }
  deleteBanner() {
    this.facade.bannersService
      .deleteBanner(this.deletedBannerId)
      .subscribe((res: IAddBannerResponse) => {
        if (res.data) {
          this.facade.dialogService.showDialog(
            'Success',
            'Banner has been deleted successfully'
          );
          this.getAllBannerImages();
        }
      });
  }
  showConfirmDialog(bannerId: number) {
    this.deletedBannerId = bannerId;
    this.deleteMessage = `Are you sure you want to delete this banner ?`;
    this.facade.dialogService.showConfirm();
  }
  showBanner(selectedBanner: IBannerImage) {
    this.showBannerImage = true;
    this.selectedBannerToView = selectedBanner;
  }
  @HostListener('document:keydown.escape', ['$event'])
  handleEscapeKey() {
    this.showBannerImage = false;
  }
  submitForReview(userId: number) {
    this.facade.bannersService
      .submitForReview(userId)
      .subscribe((res: IAddBannerResponse) => {
        if (res.data) {
          this.facade.dialogService.showDialog(
            'Success',
            'Banner has been submitted for review successfully'
          );
          this.getQueryParams();
        }
      });
  }
  exportTable() {
    this.facade.bannersService.export().subscribe((res) => {
      const blob = new Blob([res], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      const date = formatDate(new Date(), 'yyyy-MM-dd HH:mm:ss', 'EN-US');
      link.download = `Banners_${date}.xlsx`;
      link.click();
      window.URL.revokeObjectURL(link.href);
    });
  }
  filterWithStatus(status: number) {
    this.filterOptions.status = status;
    this.filterOptions.pageNumber = 1;
    this.filter();
  }
  onShowMenu(bannerId: number) {
    this.activeBannerMenu = bannerId;
  }
  onHideMenu() {
    this.activeBannerMenu = null;
  }
  isBannerMenuActive(bannerId: number) {
    return this.activeBannerMenu == bannerId;
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
