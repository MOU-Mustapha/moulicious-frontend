import { MessageStatus } from './messageStatus';

export interface IUserStatusChanged {
  userId: number;
  isActive: boolean;
}
export interface IMessageSent {
  messageId: number;
  status: MessageStatus;
}
export interface IMessageFailed {
  senderId: number;
  receiverId: number;
  body: string;
}
