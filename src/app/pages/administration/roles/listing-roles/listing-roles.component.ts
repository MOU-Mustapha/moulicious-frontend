import { formatDate, NgIf } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { TableModule } from 'primeng/table';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog/confirm-dialog.component';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { SharedModule } from '../../../../shared/shared.module';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';
import { IRole } from '../../../../core/models/role';
import { Subscription } from 'rxjs';
import { ICommonFilterOptions } from '../../../../core/models/commonFilterOptions';
import { FacadeService } from '../../../../core/services/facade.service';
import {
  IAddRoleResponse,
  IRoleManagementResponse,
} from '../../../../core/models/roleResponse';
import { Status } from '../../../../core/models/status';
import { PopoverModule } from 'primeng/popover';

@Component({
  selector: 'app-listing-roles',
  imports: [
    PaginationComponent,
    SharedModule,
    RouterModule,
    ConfirmDialogComponent,
    TableModule,
    NgIf,
    PopoverModule,
  ],
  templateUrl: './listing-roles.component.html',
  styleUrl: './listing-roles.component.scss',
})
export class ListingRolesComponent implements OnInit, OnDestroy {
  filterOptions: ICommonFilterOptions;
  subscription: Subscription;
  roles: IRole[];
  rolesCount: number;
  deletedRole: IRole;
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
      this.getAllRoles();
    });
  }
  getAllRoles() {
    this.facade.rolesService
      .getRoles(this.filterOptions)
      .subscribe((res: IRoleManagementResponse) => {
        if (
          res.data.totalCount != 0 &&
          res.data.data.length == 0 &&
          this.filterOptions.pageNumber != 1
        ) {
          this.filterOptions.pageNumber--;
          this.filter();
          return;
        }
        this.roles = res.data.data;
        this.filterOptions.pageNumber = res.data.pageNumber;
        this.filterOptions.pageSize = res.data.pageSize;
        this.rolesCount = res.data.totalCount;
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
  deleteRole() {
    this.facade.rolesService
      .deleteRole(this.deletedRole.id)
      .subscribe((res: IAddRoleResponse) => {
        if (res.data) {
          this.facade.dialogService.showDialog(
            'Success',
            'Role has been deleted successfully'
          );
          this.getQueryParams();
        }
      });
  }
  showConfirmDialog(role: IRole) {
    this.deletedRole = role;
    this.deleteMessage = `Are you sure you want to delete '${this.deletedRole.name}' ?`;
    this.facade.dialogService.showConfirm();
  }
  submitForReview(roleId: number) {
    this.facade.rolesService
      .submitForReview(roleId)
      .subscribe((res: IAddRoleResponse) => {
        if (res.data) {
          this.facade.dialogService.showDialog(
            'Success',
            'Role has been submitted for review successfully'
          );
          this.getQueryParams();
        }
      });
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
  sortingHead(key: any, status: any) {
    this.filterOptions.orderBy = key;
    this.filterOptions.asc = status;
    this.filterOptions.pageNumber = 1;
    this.filter();
  }
  exportTable() {
    this.facade.rolesService.export().subscribe((res) => {
      const blob = new Blob([res], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      const date = formatDate(new Date(), 'yyyy-MM-dd HH:mm:ss', 'EN-US');
      link.download = `Roles_${date}.xlsx`;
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
