import { Injectable } from '@angular/core';
import { HttpClientService } from '../../../http-configuration/http/http-client.service';
import { Observable } from 'rxjs';
import {
  INotificationReadResponse,
  INotificationResponse,
} from '../../models/notificationResponse';
import { ICommonFilterOptions } from '../../models/commonFilterOptions';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  constructor(private readonly http: HttpClientService) {}
  getNotifications(
    qParams: ICommonFilterOptions
  ): Observable<INotificationResponse> {
    return this.http.get<INotificationResponse>(
      '/api/Notifications/GetAll',
      qParams
    );
  }
  markNotificationAsRead(id: number): Observable<INotificationReadResponse> {
    return this.http.put<INotificationReadResponse>(
      {},
      `/api/Notifications/MarkAsRead/${id}`
    );
  }
}
