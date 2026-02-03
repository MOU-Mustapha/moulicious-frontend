import { Injectable } from '@angular/core';
import { HttpClientService } from '../../../http-configuration/http/http-client.service';
import { Observable } from 'rxjs';
import { IBannerImageResponse } from '../../models/bannerImageResponse';
import { IAdvertisementResponse } from '../../models/advertisementResponse';

@Injectable({
  providedIn: 'root',
})
export class HomeService {
  constructor(private readonly http: HttpClientService) {}
  getBannerImages(): Observable<IBannerImageResponse> {
    return this.http.get<IBannerImageResponse>('/api/BannerImages/GetAll');
  }
  getAds(): Observable<IAdvertisementResponse> {
    return this.http.get<IAdvertisementResponse>('/api/Advertisements/GetAll');
  }
}
