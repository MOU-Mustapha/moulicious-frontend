import { Injectable } from '@angular/core';
import { HttpClientService } from '../../../http-configuration/http/http-client.service';
import { Observable } from 'rxjs';
import {
  IAddAdvertisementResponse,
  IAdvertisementDetailsResponse,
  IAdvertisementManagementResponse,
} from '../../models/advertisementResponse';
import { ICommonFilterOptions } from '../../models/commonFilterOptions';
import { IRejectAdvertisement } from '../../models/reject';

@Injectable({
  providedIn: 'root',
})
export class AdvertisementsService {
  constructor(private readonly http: HttpClientService) {}
  getAdvertisements(
    qParams: ICommonFilterOptions
  ): Observable<IAdvertisementManagementResponse> {
    return this.http.get<IAdvertisementManagementResponse>(
      '/api/Advertisements/GetAllAdmin',
      qParams
    );
  }
  deleteAdvertisement(id: number): Observable<IAddAdvertisementResponse> {
    return this.http.delete<IAddAdvertisementResponse>(
      {},
      `/api/Advertisements/Delete/${id}`
    );
  }
  createAdvertisement(body: FormData): Observable<IAddAdvertisementResponse> {
    return this.http.post<IAddAdvertisementResponse>(
      body,
      '/api/Advertisements/Create'
    );
  }
  updateAdvertisement(
    id: number,
    body: FormData
  ): Observable<IAddAdvertisementResponse> {
    return this.http.put<IAddAdvertisementResponse>(
      body,
      `/api/Advertisements/Update/${id}`
    );
  }
  getAdvertisementById(id: number): Observable<IAdvertisementDetailsResponse> {
    return this.http.get<IAdvertisementDetailsResponse>(
      '/api/Advertisements/GetById',
      {
        id,
      }
    );
  }
  submitForReview(id: number): Observable<IAddAdvertisementResponse> {
    return this.http.put<IAddAdvertisementResponse>(
      {},
      `/api/Advertisements/SubmitForReview/${id}`
    );
  }
  approveAdvertisement(id: number): Observable<IAddAdvertisementResponse> {
    return this.http.put<IAddAdvertisementResponse>(
      {},
      `/api/Advertisements/Approve/${id}`
    );
  }
  rejectAdvertisement(
    id: number,
    body: IRejectAdvertisement
  ): Observable<IAddAdvertisementResponse> {
    return this.http.put<IAddAdvertisementResponse>(
      body,
      `/api/Advertisements/Reject/${id}`
    );
  }
  export() {
    return this.http.getExport('/api/Advertisements/Export');
  }
}
