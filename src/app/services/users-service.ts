import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Iuser } from '../interfaces/iuser';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private apiurl = 'https://jsonplaceholder.typicode.com/users';
  constructor(private http: HttpClient) {}

  getAllusers(): Observable<Iuser[]> {
    return this.http.get<Iuser[]>(this.apiurl);
  }
}
