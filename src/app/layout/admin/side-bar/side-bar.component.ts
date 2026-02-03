import {
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FacadeService } from '../../../core/services/facade.service';
import { INotification, ModuleType } from '../../../core/models/notification';
import {
  INotificationReadResponse,
  INotificationResponse,
} from '../../../core/models/notificationResponse';
import { ICommonFilterOptions } from '../../../core/models/commonFilterOptions';
import { SharedModule } from '../../../shared/shared.module';
import { PopoverModule } from 'primeng/popover';
import { Status } from '../../../core/models/status';
import { NgClass } from '@angular/common';
import { IUsersResponse } from '../../../core/models/userResponse';
import { IUser } from '../../../core/models/user';
import { IUserStatusChanged } from '../../../core/models/signalR';

@Component({
  selector: 'app-side-bar',
  imports: [SharedModule, RouterModule, PopoverModule, NgClass],
  templateUrl: './side-bar.component.html',
  styleUrl: './side-bar.component.scss',
})
export class SideBarComponent implements OnInit, OnDestroy {
  @ViewChild('notificationsContainer')
  notificationsContainer: ElementRef<HTMLDivElement>;
  @ViewChild('usersContainer')
  usersContainer: ElementRef<HTMLDivElement>;
  modules: any[];
  notifications: INotification[];
  filterOptions: ICommonFilterOptions;
  filterOptionsForUsers: ICommonFilterOptions;
  notificationLoading = false;
  notificationsCount: number;
  unreadNotificationsCount: number;
  users: IUser[];
  usersCount: number;
  usersLoading = false;
  constructor(
    public readonly facade: FacadeService,
    private readonly router: Router
  ) {}
  ngOnInit(): void {
    this.facade.signalRService.startConnection();
    this.facade.signalRService.onReceiveNotification(
      (notification: INotification) => {
        this.notificationsCount++;
        this.unreadNotificationsCount++;
        this.notifications.unshift(notification);
      }
    );
    this.facade.signalRService.onUserStatusChanged(
      (userStatusChanged: IUserStatusChanged) => {
        const userIndex = this.users.findIndex(
          (x) => x.id == userStatusChanged.userId
        );
        if (userIndex)
          this.users[userIndex].isUserActive = userStatusChanged.isActive;
      }
    );
    this.filterOptions = {
      pageNumber: 1,
      pageSize: 5,
    };
    this.getAllNotifications();
    this.modules = [
      {
        name: 'Welcome',
        link: '/administration',
        icon: 'assets/icons/welcome.svg',
      },
      {
        name: 'Roles Management',
        link: '/administration/roles',
        icon: 'assets/icons/roles.svg',
      },
      {
        name: 'Users Management',
        link: '/administration/users',
        icon: 'assets/icons/users.svg',
      },
      {
        name: 'Brands Management',
        link: '/administration/brands',
        icon: 'assets/icons/brands.svg',
      },
      {
        name: 'Categories Management',
        link: '/administration/categories',
        icon: 'assets/icons/categories.svg',
      },
      {
        name: 'Products Management',
        link: '/administration/products',
        icon: 'assets/icons/products.svg',
      },
      {
        name: 'Banners Management',
        link: '/administration/banners',
        icon: 'assets/icons/banner.svg',
      },
      {
        name: 'Advertisements Management',
        link: '/administration/advertisements',
        icon: 'assets/icons/ads.svg',
      },
    ];
  }
  getAllNotifications() {
    this.facade.notificationService
      .getNotifications(this.filterOptions)
      .subscribe((res: INotificationResponse) => {
        this.notifications = res.data.data;
        this.filterOptions.pageNumber = res.data.pageNumber;
        this.filterOptions.pageSize = res.data.pageSize;
        this.notificationsCount = res.data.totalCount;
        this.unreadNotificationsCount = res.data.totalUnread;
      });
  }
  markAsRead(notification: INotification, index: number) {
    if (!notification.isRead) {
      this.facade.notificationService
        .markNotificationAsRead(notification.id)
        .subscribe((res: INotificationReadResponse) => {
          if (res.data) {
            this.notifications[index].isRead = true;
            this.unreadNotificationsCount--;
            this.navigateToModule(notification);
          }
        });
    } else {
      this.navigateToModule(notification);
    }
  }
  navigateToModule(notification: INotification) {
    switch (notification.type) {
      case ModuleType.roles:
        if (
          !notification.isItemReviewed &&
          notification.itemStatus == Status.pendingForReview &&
          this.facade.authService.getUser().roleName == 'Checker'
        ) {
          this.router.navigate(['/administration/roles/review-role'], {
            queryParams: {
              roleId: notification.itemId,
            },
          });
        } else {
          this.router.navigate(['/administration/roles/view-role'], {
            queryParams: {
              roleId: notification.itemId,
            },
          });
        }
        break;
      case ModuleType.users:
        if (
          !notification.isItemReviewed &&
          notification.itemStatus == Status.pendingForReview &&
          this.facade.authService.getUser().roleName == 'Checker'
        ) {
          this.router.navigate(['/administration/users/review-user'], {
            queryParams: {
              userId: notification.itemId,
            },
          });
        } else {
          this.router.navigate(['/administration/users/view-user'], {
            queryParams: {
              userId: notification.itemId,
            },
          });
        }
        break;
      case ModuleType.brands:
        if (
          !notification.isItemReviewed &&
          notification.itemStatus == Status.pendingForReview &&
          this.facade.authService.getUser().roleName == 'Checker'
        ) {
          this.router.navigate(['/administration/brands/review-brand'], {
            queryParams: {
              brandId: notification.itemId,
            },
          });
        } else {
          this.router.navigate(['/administration/brands/view-brand'], {
            queryParams: {
              brandId: notification.itemId,
            },
          });
        }
        break;
      case ModuleType.categories:
        if (
          !notification.isItemReviewed &&
          notification.itemStatus == Status.pendingForReview &&
          this.facade.authService.getUser().roleName == 'Checker'
        ) {
          this.router.navigate(['/administration/categories/review-category'], {
            queryParams: {
              categoryId: notification.itemId,
            },
          });
        } else {
          this.router.navigate(['/administration/categories/view-category'], {
            queryParams: {
              categoryId: notification.itemId,
            },
          });
        }
        break;
      case ModuleType.products:
        if (
          !notification.isItemReviewed &&
          notification.itemStatus == Status.pendingForReview &&
          this.facade.authService.getUser().roleName == 'Checker'
        ) {
          this.router.navigate(['/administration/products/review-product'], {
            queryParams: {
              productId: notification.itemId,
            },
          });
        } else {
          this.router.navigate(['/administration/products/view-product'], {
            queryParams: {
              productId: notification.itemId,
            },
          });
        }
        break;
      case ModuleType.banners:
        if (
          !notification.isItemReviewed &&
          notification.itemStatus == Status.pendingForReview &&
          this.facade.authService.getUser().roleName == 'Checker'
        ) {
          this.router.navigate(['/administration/banners/review-banner'], {
            queryParams: {
              bannerId: notification.itemId,
            },
          });
        } else {
          this.router.navigate(['/administration/banners/view-banner'], {
            queryParams: {
              bannerId: notification.itemId,
            },
          });
        }
        break;
      case ModuleType.advertisements:
        if (
          !notification.isItemReviewed &&
          notification.itemStatus == Status.pendingForReview &&
          this.facade.authService.getUser().roleName == 'Checker'
        ) {
          this.router.navigate(
            ['/administration/advertisements/review-advertisement'],
            {
              queryParams: {
                advertisementId: notification.itemId,
              },
            }
          );
        } else {
          this.router.navigate(
            ['/administration/advertisements/view-advertisement'],
            {
              queryParams: {
                advertisementId: notification.itemId,
              },
            }
          );
        }
        break;
    }
  }
  showMoreNotifications() {
    this.notificationLoading = true;
    this.filterOptions.pageNumber++;
    this.facade.notificationService
      .getNotifications(this.filterOptions)
      .subscribe((res: INotificationResponse) => {
        this.notifications.push(...res.data.data);
        this.filterOptions.pageNumber = res.data.pageNumber;
        this.filterOptions.pageSize = res.data.pageSize;
        this.notificationsCount = res.data.totalCount;
        this.unreadNotificationsCount = res.data.totalUnread;
        this.notificationLoading = false;
        setTimeout(() => {
          this.scrollDown();
        }, 10);
      });
  }
  scrollDown() {
    const element = this.notificationsContainer?.nativeElement;
    element.scrollTo({
      behavior: 'smooth',
      top: element.scrollHeight,
    });
  }
  getAllChatUsers() {
    this.filterOptionsForUsers = {
      pageNumber: 1,
      pageSize: 6,
    };
    this.usersLoading = true;
    this.facade.usersService
      .getChatUsers(this.filterOptionsForUsers)
      .subscribe((res: IUsersResponse) => {
        this.users = res.data.data;
        this.filterOptionsForUsers.pageNumber = res.data.pageNumber;
        this.filterOptionsForUsers.pageSize = res.data.pageSize;
        this.usersCount = res.data.totalCount;
        this.usersLoading = false;
      });
  }
  showMoreUsers() {
    this.usersLoading = true;
    this.filterOptionsForUsers.pageNumber++;
    this.facade.usersService
      .getChatUsers(this.filterOptionsForUsers)
      .subscribe((res: IUsersResponse) => {
        this.users.push(...res.data.data);
        this.filterOptionsForUsers.pageNumber = res.data.pageNumber;
        this.filterOptionsForUsers.pageSize = res.data.pageSize;
        this.usersCount = res.data.totalCount;
        this.usersLoading = false;
        setTimeout(() => {
          this.scrollDownUsers();
        }, 10);
      });
  }
  scrollDownUsers() {
    const element = this.usersContainer?.nativeElement;
    element.scrollTo({
      behavior: 'smooth',
      top: element.scrollHeight,
    });
  }
  logout() {
    this.facade.authService.logout();
  }
  ngOnDestroy(): void {
    this.facade.signalRService.stopConnection();
  }
}
