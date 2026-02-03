import { IAdvertisement } from './advertisement';
import { IBannerImage } from './bannerImage';
import { IBrand } from './brand';
import { ICartProduct } from './cart';
import { ICategory } from './category';
import { IMessage } from './message';
import { IFavoriteProduct } from './favoriteProduct';
import { INotification } from './notification';
import { IProduct } from './product';
import { IRole } from './role';
import { IUser } from './user';

export interface IListingResponse {
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  data: IProduct[];
}

export interface IListingFavoriteResponse {
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  data: IFavoriteProduct[];
}

export interface IListingCartResponse {
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  data: ICartProduct[];
}

export interface IListingUsersResponse {
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  data: IUser[];
}

export interface IListingBrandsResponse {
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  data: IBrand[];
}
export interface IListingCategoriesResponse {
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  data: ICategory[];
}

export interface IListingRolesResponse {
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  data: IRole[];
}

export interface IListingBannersResponse {
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  data: IBannerImage[];
}

export interface IListingAdvertisementsResponse {
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  data: IAdvertisement[];
}

export interface IListingNotificationsResponse {
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  totalUnread: number;
  data: INotification[];
}

export interface IListingChatMessagesResponse {
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  data: IMessage[];
}
