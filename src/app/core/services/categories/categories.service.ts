import { Injectable } from '@angular/core';
import { HttpClientService } from '../../../http-configuration/http/http-client.service';
import { ICommonFilterOptions } from '../../models/commonFilterOptions';
import {
  IAddCategoryResponse,
  ICategoryDetailsResponse,
  ICategoryManagementResponse,
} from '../../models/categoryResponse';
import { Observable } from 'rxjs';
import { IRejectCategory } from '../../models/reject';

@Injectable({
  providedIn: 'root',
})
export class CategoriesService {
  constructor(private readonly http: HttpClientService) {}
  getCategories(
    qParams: ICommonFilterOptions
  ): Observable<ICategoryManagementResponse> {
    return this.http.get<ICategoryManagementResponse>(
      '/api/Categories/GetAll',
      qParams
    );
  }
  deleteCategory(id: number): Observable<IAddCategoryResponse> {
    return this.http.delete<IAddCategoryResponse>(
      {},
      `/api/Categories/Delete/${id}`
    );
  }
  createCategory(body: FormData): Observable<IAddCategoryResponse> {
    return this.http.post<IAddCategoryResponse>(body, '/api/Categories/Create');
  }
  updateCategory(id: number, body: FormData): Observable<IAddCategoryResponse> {
    return this.http.put<IAddCategoryResponse>(
      body,
      `/api/Categories/Update/${id}`
    );
  }
  getCategoryById(id: number): Observable<IAddCategoryResponse> {
    return this.http.get<IAddCategoryResponse>('/api/Categories/GetById', {
      id,
    });
  }
  getCategoryByIdAdmin(id: number): Observable<ICategoryDetailsResponse> {
    return this.http.get<ICategoryDetailsResponse>(
      '/api/Categories/GetByIdAdmin',
      {
        id,
      }
    );
  }
  submitForReview(id: number): Observable<IAddCategoryResponse> {
    return this.http.put<IAddCategoryResponse>(
      {},
      `/api/Categories/SubmitForReview/${id}`
    );
  }
  approveCategory(id: number): Observable<IAddCategoryResponse> {
    return this.http.put<IAddCategoryResponse>(
      {},
      `/api/Categories/Approve/${id}`
    );
  }
  rejectCategory(
    id: number,
    body: IRejectCategory
  ): Observable<IAddCategoryResponse> {
    return this.http.put<IAddCategoryResponse>(
      body,
      `/api/Categories/Reject/${id}`
    );
  }
  export() {
    return this.http.getExport('/api/Categories/Export');
  }
}
