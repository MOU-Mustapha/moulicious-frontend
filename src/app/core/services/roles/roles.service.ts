import { Injectable } from '@angular/core';
import { HttpClientService } from '../../../http-configuration/http/http-client.service';
import { ICommonFilterOptions } from '../../models/commonFilterOptions';
import {
  IAddRoleResponse,
  IRoleDetailsResponse,
  IRoleManagementResponse,
} from '../../models/roleResponse';
import { Observable } from 'rxjs';
import { IAddRole } from '../../models/role';
import { IRejectRole } from '../../models/reject';

@Injectable({
  providedIn: 'root',
})
export class RolesService {
  constructor(private readonly http: HttpClientService) {}
  getRoles(qParams: ICommonFilterOptions): Observable<IRoleManagementResponse> {
    return this.http.get<IRoleManagementResponse>('/api/Roles/GetAll', qParams);
  }
  deleteRole(id: number): Observable<IAddRoleResponse> {
    return this.http.delete<IAddRoleResponse>({}, `/api/Roles/Delete/${id}`);
  }
  createRole(body: IAddRole): Observable<IAddRoleResponse> {
    return this.http.post<IAddRoleResponse>(body, '/api/Roles/Create');
  }
  updateRole(id: number, body: IAddRole): Observable<IAddRoleResponse> {
    return this.http.put<IAddRoleResponse>(body, `/api/Roles/Update/${id}`);
  }
  getRoleById(id: number): Observable<IRoleDetailsResponse> {
    return this.http.get<IRoleDetailsResponse>('/api/Roles/GetById', { id });
  }
  submitForReview(id: number): Observable<IAddRoleResponse> {
    return this.http.put<IAddRoleResponse>(
      {},
      `/api/Roles/SubmitForReview/${id}`
    );
  }
  approveRole(id: number): Observable<IAddRoleResponse> {
    return this.http.put<IAddRoleResponse>({}, `/api/Roles/Approve/${id}`);
  }
  rejectRole(id: number, body: IRejectRole): Observable<IAddRoleResponse> {
    return this.http.put<IAddRoleResponse>(body, `/api/Roles/Reject/${id}`);
  }
  export() {
    return this.http.getExport('/api/Roles/Export');
  }
}
