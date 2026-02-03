import { MessageStatus } from './messageStatus';

export interface IMessage {
  id: number;
  modifiedDate: Date;
  userId: number;
  receiverId: number;
  body: string;
  status: MessageStatus;
  isUpdated: boolean;
  isDeleted: boolean;
}
