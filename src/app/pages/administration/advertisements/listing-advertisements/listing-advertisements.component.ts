import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog/confirm-dialog.component';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { IAdvertisement } from '../../../../core/models/advertisement';
import { FacadeService } from '../../../../core/services/facade.service';
import {
  IAddAdvertisementResponse,
  IAdvertisementManagementResponse,
} from '../../../../core/models/advertisementResponse';
import { SharedModule } from '../../../../shared/shared.module';
import { ICommonFilterOptions } from '../../../../core/models/commonFilterOptions';
import { Subscription } from 'rxjs';
import { Status } from '../../../../core/models/status';
import { formatDate } from '@angular/common';
import { PopoverModule } from 'primeng/popover';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';

@Component({
  selector: 'app-listing-advertisements',
  imports: [
    SharedModule,
    RouterModule,
    ConfirmDialogComponent,
    PaginationComponent,
    PopoverModule,
  ],
  templateUrl: './listing-advertisements.component.html',
  styleUrl: './listing-advertisements.component.scss',
})
export class ListingAdvertisementsComponent implements OnInit, OnDestroy {
  filterOptions: ICommonFilterOptions;
  subscription: Subscription;
  advertisements: IAdvertisement[];
  advertisementsCount: number;
  deletedAdvertisementId: number;
  deleteMessage: string;
  showAdvertisementImage = false;
  selectedAdvertisementToView: IAdvertisement;
  statusEnum = Status;
  activeAdvertisementMenu: any;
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
      this.getAllAdvertisements();
    });
  }
  getAllAdvertisements() {
    this.facade.advertisementService
      .getAdvertisements(this.filterOptions)
      .subscribe((res: IAdvertisementManagementResponse) => {
        if (
          res.data.totalCount != 0 &&
          res.data.data.length == 0 &&
          this.filterOptions.pageNumber != 1
        ) {
          this.filterOptions.pageNumber--;
          this.filter();
          return;
        }
        this.advertisements = res.data.data;
        this.filterOptions.pageNumber = res.data.pageNumber;
        this.filterOptions.pageSize = res.data.pageSize;
        this.advertisementsCount = res.data.totalCount;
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
  deleteAdvertisement() {
    this.facade.advertisementService
      .deleteAdvertisement(this.deletedAdvertisementId)
      .subscribe((res: IAddAdvertisementResponse) => {
        if (res.data) {
          this.facade.dialogService.showDialog(
            'Success',
            'Advertisement has been deleted successfully'
          );
          this.getAllAdvertisements();
        }
      });
  }
  showConfirmDialog(advertisementId: number) {
    this.deletedAdvertisementId = advertisementId;
    this.deleteMessage = `Are you sure you want to delete this Advertisement ?`;
    this.facade.dialogService.showConfirm();
  }
  showAdvertisement(selectedAdvertisement: IAdvertisement) {
    this.showAdvertisementImage = true;
    this.selectedAdvertisementToView = selectedAdvertisement;
  }
  @HostListener('document:keydown.escape', ['$event'])
  handleEscapeKey() {
    this.showAdvertisementImage = false;
  }
  submitForReview(userId: number) {
    this.facade.advertisementService
      .submitForReview(userId)
      .subscribe((res: IAddAdvertisementResponse) => {
        if (res.data) {
          this.facade.dialogService.showDialog(
            'Success',
            'Advertisement has been submitted for review successfully'
          );
          this.getQueryParams();
        }
      });
  }
  exportTable() {
    this.facade.advertisementService.export().subscribe((res) => {
      const blob = new Blob([res], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      const date = formatDate(new Date(), 'yyyy-MM-dd HH:mm:ss', 'EN-US');
      link.download = `Advertisements_${date}.xlsx`;
      link.click();
      window.URL.revokeObjectURL(link.href);
    });
  }
  filterWithStatus(status: number) {
    this.filterOptions.status = status;
    this.filterOptions.pageNumber = 1;
    this.filter();
  }
  onShowMenu(advertisementId: number) {
    this.activeAdvertisementMenu = advertisementId;
  }
  onHideMenu() {
    this.activeAdvertisementMenu = null;
  }
  isAdvertisementMenuActive(advertisementId: number) {
    return this.activeAdvertisementMenu == advertisementId;
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
