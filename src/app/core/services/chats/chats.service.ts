import { Injectable } from '@angular/core';
import { HttpClientService } from '../../../http-configuration/http/http-client.service';
import { Observable } from 'rxjs';
import { ICommonFilterOptions } from '../../models/commonFilterOptions';
import { IChatMessagesResponse } from '../../models/chatMessagesResponse';

@Injectable({
  providedIn: 'root',
})
export class ChatsService {
  constructor(private readonly http: HttpClientService) {}
  getChatMessages(
    qParams: ICommonFilterOptions,
    receiverUserId: number
  ): Observable<IChatMessagesResponse> {
    return this.http.get<IChatMessagesResponse>(
      `/api/Messages/GetChatMessages/${receiverUserId}`,
      qParams
    );
  }
}
