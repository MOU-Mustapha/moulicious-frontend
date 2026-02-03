import { Injectable } from '@angular/core';
import { HttpClientService } from '../../../http-configuration/http/http-client.service';
import { Observable } from 'rxjs';
import {
  IAddUserResponse,
  IUserDetailsResponse,
  IUsersResponse,
} from '../../models/userResponse';
import { IRoleResponse } from '../../models/roleResponse';
import { IAddUser } from '../../models/user';
import { IUsersFilterOptions } from '../../models/usersFilterOptions';
import { IRejectUser } from '../../models/reject';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  constructor(private readonly http: HttpClientService) {}
  getUsers(qParams: IUsersFilterOptions): Observable<IUsersResponse> {
    return this.http.get<IUsersResponse>('/api/Users/GetAll', qParams);
  }
  getRoles(): Observable<IRoleResponse> {
    return this.http.get<IRoleResponse>('/api/Lookups/GetAllRoles');
  }
  deleteUser(id: number): Observable<IAddUserResponse> {
    return this.http.delete<IAddUserResponse>({}, `/api/Users/Delete/${id}`);
  }
  createUser(body: IAddUser): Observable<IAddUserResponse> {
    return this.http.post<IAddUserResponse>(body, '/api/Users/Create');
  }
  updateUser(id: number, body: IAddUser): Observable<IAddUserResponse> {
    return this.http.put<IAddUserResponse>(body, `/api/Users/Update/${id}`);
  }
  getUserById(id: number): Observable<IUserDetailsResponse> {
    return this.http.get<IUserDetailsResponse>('/api/Users/GetById', { id });
  }
  submitForReview(id: number): Observable<IAddUserResponse> {
    return this.http.put<IAddUserResponse>(
      {},
      `/api/Users/SubmitForReview/${id}`
    );
  }
  approveUser(id: number): Observable<IAddUserResponse> {
    return this.http.put<IAddUserResponse>({}, `/api/Users/Approve/${id}`);
  }
  rejectUser(id: number, body: IRejectUser): Observable<IAddUserResponse> {
    return this.http.put<IAddUserResponse>(body, `/api/Users/Reject/${id}`);
  }
  export() {
    return this.http.getExport('/api/Users/Export');
  }
  getChatUsers(qParams: IUsersFilterOptions): Observable<IUsersResponse> {
    return this.http.get<IUsersResponse>('/api/Users/GetChatUsers', qParams);
  }
}
