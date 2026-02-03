import { Injectable } from '@angular/core';
import { HttpClientService } from '../../../http-configuration/http/http-client.service';
import { Observable } from 'rxjs';
import {
  IAddBannerResponse,
  IBannerDetailsResponse,
  IBannerManagementResponse,
} from '../../models/bannerImageResponse';
import { ICommonFilterOptions } from '../../models/commonFilterOptions';
import { IRejectBanner } from '../../models/reject';

@Injectable({
  providedIn: 'root',
})
export class BannersService {
  constructor(private readonly http: HttpClientService) {}
  getBanners(
    qParams: ICommonFilterOptions
  ): Observable<IBannerManagementResponse> {
    return this.http.get<IBannerManagementResponse>(
      '/api/BannerImages/GetAllAdmin',
      qParams
    );
  }
  deleteBanner(id: number): Observable<IAddBannerResponse> {
    return this.http.delete<IAddBannerResponse>(
      {},
      `/api/BannerImages/Delete/${id}`
    );
  }
  createBanner(body: FormData): Observable<IAddBannerResponse> {
    return this.http.post<IAddBannerResponse>(body, '/api/BannerImages/Create');
  }
  updateBanner(id: number, body: FormData): Observable<IAddBannerResponse> {
    return this.http.put<IAddBannerResponse>(
      body,
      `/api/BannerImages/Update/${id}`
    );
  }
  getBannerById(id: number): Observable<IBannerDetailsResponse> {
    return this.http.get<IBannerDetailsResponse>('/api/BannerImages/GetById', {
      id,
    });
  }

  submitForReview(id: number): Observable<IAddBannerResponse> {
    return this.http.put<IAddBannerResponse>(
      {},
      `/api/BannerImages/SubmitForReview/${id}`
    );
  }
  approveBanner(id: number): Observable<IAddBannerResponse> {
    return this.http.put<IAddBannerResponse>(
      {},
      `/api/BannerImages/Approve/${id}`
    );
  }
  rejectBanner(
    id: number,
    body: IRejectBanner
  ): Observable<IAddBannerResponse> {
    return this.http.put<IAddBannerResponse>(
      body,
      `/api/BannerImages/Reject/${id}`
    );
  }
  export() {
    return this.http.getExport('/api/BannerImages/Export');
  }
}
