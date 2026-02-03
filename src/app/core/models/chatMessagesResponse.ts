import { IListingChatMessagesResponse } from './listingResponse';

export interface IChatMessagesResponse {
  message: string;
  isSuccess: boolean;
  data: IListingChatMessagesResponse;
}
