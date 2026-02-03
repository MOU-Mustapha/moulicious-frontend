import { Injectable } from '@angular/core';
import { HttpClientService } from '../../../http-configuration/http/http-client.service';
import { ICommonFilterOptions } from '../../models/commonFilterOptions';
import {
  IAddBrandResponse,
  IBrandDetailsResponse,
  IBrandManagementResponse,
} from '../../models/brandResponse';
import { Observable } from 'rxjs';
import { IRejectBrand } from '../../models/reject';

@Injectable({
  providedIn: 'root',
})
export class BrandsService {
  constructor(private readonly http: HttpClientService) {}
  getBrands(
    qParams: ICommonFilterOptions
  ): Observable<IBrandManagementResponse> {
    return this.http.get<IBrandManagementResponse>(
      '/api/Brands/GetAll',
      qParams
    );
  }
  deleteBrand(id: number): Observable<IAddBrandResponse> {
    return this.http.delete<IAddBrandResponse>({}, `/api/Brands/Delete/${id}`);
  }
  createBrand(body: FormData): Observable<IAddBrandResponse> {
    return this.http.post<IAddBrandResponse>(body, '/api/Brands/Create');
  }
  updateBrand(id: number, body: FormData): Observable<IAddBrandResponse> {
    return this.http.put<IAddBrandResponse>(body, `/api/Brands/Update/${id}`);
  }
  getBrandById(id: number): Observable<IAddBrandResponse> {
    return this.http.get<IAddBrandResponse>('/api/Brands/GetById', { id });
  }
  getBrandByIdAdmin(id: number): Observable<IBrandDetailsResponse> {
    return this.http.get<IBrandDetailsResponse>('/api/Brands/GetByIdAdmin', {
      id,
    });
  }
  submitForReview(id: number): Observable<IAddBrandResponse> {
    return this.http.put<IAddBrandResponse>(
      {},
      `/api/Brands/SubmitForReview/${id}`
    );
  }
  approveBrand(id: number): Observable<IAddBrandResponse> {
    return this.http.put<IAddBrandResponse>({}, `/api/Brands/Approve/${id}`);
  }
  rejectBrand(id: number, body: IRejectBrand): Observable<IAddBrandResponse> {
    return this.http.put<IAddBrandResponse>(body, `/api/Brands/Reject/${id}`);
  }
  export() {
    return this.http.getExport('/api/Brands/Export');
  }
}
