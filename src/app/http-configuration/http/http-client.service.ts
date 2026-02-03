import { Injectable } from '@angular/core';
import { environment } from '../../../environemnts/environment';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class HttpClientService {
  constructor(private readonly http: HttpClient) {}
  fullRequestURL(resource: string | number): string {
    return environment.apiHost + resource;
  }
  serializeObject(obj: any, parentSerialized: string): string {
    let str = '';
    Object.keys(obj).forEach((key) => {
      const value = obj[key];
      if (value instanceof Object) {
        str += this.serializeObject(value, `${parentSerialized}[${key}]`);
      } else {
        str += `${parentSerialized}[${key}]=${value}&`;
      }
    });
    return str;
  }
  optionToString(key: string, value: any): string {
    if (value == null || value == undefined) {
      return '';
    }
    let str = '';
    if (value instanceof Array) {
      value.forEach((element, index) => {
        str += `${key}[${index}]=${element}&`;
      });
    } else if (value instanceof Object) {
      Object.keys(value).forEach((element) => {
        if (value instanceof Object) {
          str += this.serializeObject(value[element], `${key}[${element}]`);
        } else {
          str += `${key}[${element}]=${value[element]}&`;
        }
      });
    } else {
      str += `${key}=${value}&`;
    }
    return str;
  }
  getArgs(options: any): string {
    if (!options) {
      return '';
    }
    let args = '?';
    Object.keys(options).forEach((key) => {
      args += this.optionToString(key, options[key]);
    });
    return args;
  }

  get<t>(resource?: any, params?: {}): Observable<t> {
    if (params) {
      resource += this.getArgs(params);
    }
    return this.http.get<t>(this.fullRequestURL(resource));
  }

  post<t>(body: any = {}, resource?: any, params?: {}): Observable<t> {
    if (params) {
      resource += this.getArgs(params);
    }
    return this.http.post<t>(this.fullRequestURL(resource), body);
  }

  put<t>(body: any = {}, resource?: any, params?: {}): Observable<t> {
    if (params) {
      resource += this.getArgs(params);
    }
    return this.http.put<t>(this.fullRequestURL(resource), body);
  }

  delete<t>(params: any = {}, resource?: any): Observable<t> {
    if (params) {
      resource += this.getArgs(params);
    }
    return this.http.delete<t>(this.fullRequestURL(resource));
  }
  getExport(resource?: any | number, params?: {}): Observable<any> {
    if (params) {
      resource += this.getArgs(params);
    }
    return this.http.get(this.fullRequestURL(resource), {
      responseType: 'blob',
    });
  }
}
