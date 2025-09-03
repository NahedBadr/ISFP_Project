import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Mobile } from '../interfaces/mobile';

@Injectable({
  providedIn: 'root',
})
export class MobileService {
  private baseurl = 'https://api.restful-api.dev/objects';

  constructor(private http: HttpClient) {}

  GetAll(): Observable<Mobile[]> {
    return this.http.get<Mobile[]>(this.baseurl);
  }
  GetById(id: string): Observable<Mobile> {
    return this.http.get<Mobile>(`${this.baseurl}/${id}`);
  }
  create(mobile: Mobile): Observable<Mobile> {
    return this.http.post<Mobile>(this.baseurl, mobile);
  }
  update(id: string, mobile: Mobile): Observable<Mobile> {
    return this.http.put<Mobile>(`${this.baseurl}/${id}`, mobile);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseurl}/${id}`);
  }
}
