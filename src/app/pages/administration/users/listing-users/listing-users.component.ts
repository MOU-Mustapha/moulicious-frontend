import { Component, OnDestroy, OnInit } from '@angular/core';
import { IUser } from '../../../../core/models/user';
import { Subscription } from 'rxjs';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FacadeService } from '../../../../core/services/facade.service';
import {
  IAddUserResponse,
  IUsersResponse,
} from '../../../../core/models/userResponse';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';
import { SharedModule } from '../../../../shared/shared.module';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog/confirm-dialog.component';
import { TableModule } from 'primeng/table';
import { formatDate, NgIf } from '@angular/common';
import { IUsersFilterOptions } from '../../../../core/models/usersFilterOptions';
import { IRoleResponse } from '../../../../core/models/roleResponse';
import { IRole } from '../../../../core/models/role';
import { Status } from '../../../../core/models/status';
import { PopoverModule } from 'primeng/popover';

@Component({
  selector: 'app-listing-users',
  imports: [
    PaginationComponent,
    SharedModule,
    RouterModule,
    ConfirmDialogComponent,
    TableModule,
    NgIf,
    PopoverModule,
  ],
  templateUrl: './listing-users.component.html',
  styleUrl: './listing-users.component.scss',
})
export class ListingUsersComponent implements OnInit, OnDestroy {
  filterOptions: IUsersFilterOptions;
  subscription: Subscription;
  users: IUser[];
  usersCount: number;
  deletedUser: IUser;
  deleteMessage: string;
  roles: IRole[];
  statusEnum = Status;
  constructor(
    public readonly facade: FacadeService,
    private readonly acRoute: ActivatedRoute,
    private readonly router: Router
  ) {}
  ngOnInit(): void {
    window.scrollTo({ behavior: 'smooth', top: 0 });
    this.facade.dialogService.hideConfirm();
    this.getAllRoles();
    this.getQueryParams();
  }
  getQueryParams(): void {
    this.subscription = this.acRoute.queryParamMap.subscribe((qParams) => {
      const filters: IUsersFilterOptions = {
        pageNumber: 1,
        pageSize: 10,
      };
      qParams.keys.forEach((key) => {
        const value = qParams.get(key);
        if (value) {
          if (key === 'searchKey' || key === 'orderBy') {
            (filters as any)[key as keyof IUsersFilterOptions] =
              value as string;
          } else {
            (filters as any)[key] = JSON.parse(value as string);
          }
        }
      });
      this.filterOptions = filters;
      this.getAllUsers();
    });
  }
  getAllRoles() {
    this.facade.usersService.getRoles().subscribe((res: IRoleResponse) => {
      if (res.data) {
        this.roles = res.data;
      }
    });
  }
  getAllUsers() {
    this.facade.usersService
      .getUsers(this.filterOptions)
      .subscribe((res: IUsersResponse) => {
        if (
          res.data.totalCount != 0 &&
          res.data.data.length == 0 &&
          this.filterOptions.pageNumber != 1
        ) {
          this.filterOptions.pageNumber--;
          this.filter();
          return;
        }
        this.users = res.data.data;
        this.filterOptions.pageNumber = res.data.pageNumber;
        this.filterOptions.pageSize = res.data.pageSize;
        this.usersCount = res.data.totalCount;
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
  deleteUser() {
    this.facade.usersService
      .deleteUser(this.deletedUser.id)
      .subscribe((res: IAddUserResponse) => {
        if (res.data) {
          this.facade.dialogService.showDialog(
            'Success',
            'User has been deleted successfully'
          );
          this.getQueryParams();
        }
      });
  }
  showConfirmDialog(user: IUser) {
    this.deletedUser = user;
    this.deleteMessage = `Are you sure you want to delete '${this.deletedUser.name}' ?`;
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
    this.facade.usersService
      .submitForReview(userId)
      .subscribe((res: IAddUserResponse) => {
        if (res.data) {
          this.facade.dialogService.showDialog(
            'Success',
            'User has been submitted for review successfully'
          );
          this.getQueryParams();
        }
      });
  }
  exportTable() {
    this.facade.usersService.export().subscribe((res) => {
      const blob = new Blob([res], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      const date = formatDate(new Date(), 'yyyy-MM-dd HH:mm:ss', 'EN-US');
      link.download = `Users_${date}.xlsx`;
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
