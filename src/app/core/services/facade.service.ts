import { Injectable, Injector } from '@angular/core';
import { DialogService } from './dialog/dialog.service';
import { LoaderService } from './loader/loader.service';
import { AuthService } from './auth/auth.service';
import { PermissionsService } from './permissions/permissions.service';
import { SharedService } from './shared/shared.service';
import { HomeService } from './home/home.service';
import { ProductsService } from './products/products.service';
import { UsersService } from './users/users.service';
import { BrandsService } from './brands/brands.service';
import { CategoriesService } from './categories/categories.service';
import { BannersService } from './banners/banners.service';
import { AdvertisementsService } from './advertisements/advertisements.service';
import { RolesService } from './roles/roles.service';
import { SignalRService } from './signalR/signal-r.service';
import { NotificationService } from './notification/notification.service';
import { ChatsService } from './chats/chats.service';
import { SoundsService } from './sounds/sounds.service';

@Injectable({
  providedIn: 'root',
})
export class FacadeService {
  constructor(private readonly injector: Injector) {}
  get dialogService(): DialogService {
    return this.injector.get(DialogService);
  }
  get loaderService(): LoaderService {
    return this.injector.get(LoaderService);
  }
  get authService(): AuthService {
    return this.injector.get(AuthService);
  }
  get permissionsService(): PermissionsService {
    return this.injector.get(PermissionsService);
  }
  get sharedService(): SharedService {
    return this.injector.get(SharedService);
  }
  get homeService(): HomeService {
    return this.injector.get(HomeService);
  }
  get productsService(): ProductsService {
    return this.injector.get(ProductsService);
  }
  get usersService(): UsersService {
    return this.injector.get(UsersService);
  }
  get brandsService(): BrandsService {
    return this.injector.get(BrandsService);
  }
  get categoriesService(): CategoriesService {
    return this.injector.get(CategoriesService);
  }
  get bannersService(): BannersService {
    return this.injector.get(BannersService);
  }
  get advertisementService(): AdvertisementsService {
    return this.injector.get(AdvertisementsService);
  }
  get rolesService(): RolesService {
    return this.injector.get(RolesService);
  }
  get signalRService(): SignalRService {
    return this.injector.get(SignalRService);
  }
  get notificationService(): NotificationService {
    return this.injector.get(NotificationService);
  }
  get chatsService(): ChatsService {
    return this.injector.get(ChatsService);
  }
  get soundsService(): SoundsService {
    return this.injector.get(SoundsService);
  }
}
