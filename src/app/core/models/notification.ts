import { Status } from './status';

export enum ModuleType {
  roles = 1,
  users,
  brands,
  categories,
  products,
  banners,
  advertisements,
}

export interface INotification {
  id: number;
  body: string;
  type: ModuleType;
  itemId: number;
  itemStatus: Status;
  isRead: boolean;
  isItemReviewed: boolean;
  modifiedDate: Date;
}
