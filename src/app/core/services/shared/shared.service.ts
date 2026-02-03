import { Injectable } from '@angular/core';
import { HttpClientService } from '../../../http-configuration/http/http-client.service';
import { BehaviorSubject, Observable } from 'rxjs';
import { ICategoryResponse } from '../../models/categoryResponse';
import { ICategory } from '../../models/category';
import { IBrandResponse } from '../../models/brandResponse';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root',
})
export class SharedService {
  showReviewDialog = false;
  categories = new BehaviorSubject<ICategory[]>([]);
  constructor(
    private readonly http: HttpClientService,
    private readonly toasterService: ToastrService
  ) {}
  getAllCategories(): Observable<ICategoryResponse> {
    return this.http.get<ICategoryResponse>('/api/Lookups/GetAllCategories');
  }
  getAllBrands(): Observable<IBrandResponse> {
    return this.http.get<IBrandResponse>('/api/Lookups/GetAllBrands');
  }
  actionSuccessfullyDone(message: string) {
    this.toasterService.success(message, 'Success', {
      closeButton: true,
      timeOut: 2000,
      positionClass: 'toast-bottom-right',
    });
  }
  warning(message: string) {
    this.toasterService.warning(message, 'Warning', {
      closeButton: true,
      timeOut: 2000,
      positionClass: 'toast-bottom-right',
    });
  }
}
