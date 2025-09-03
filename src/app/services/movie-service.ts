import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Imovie } from '../interfaces/imovie';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  private apiurl = 'https://www.omdbapi.com/';
  private apiKey = 'b47c05ec';

  constructor(private http: HttpClient) {}

  getMovieByTitle(
    title: string,
    year?: string,
    plot: 'short' | 'full' = 'short'
  ): Observable<Imovie> {
    // searchmovie title and year
    let url = `${this.apiurl}?t=${title}&plot=${plot}&apiKey=${this.apiKey}`;
    if (year) {
      url += `&y=${year}`;
    }
    return this.http.get<Imovie>(url);
  }

  getMovieByYear(Year: string): Observable<Imovie> {
    return this.http.get<Imovie>(`${this.apiurl}?t=${Year}&apiKey=${this.apiKey}`);
  }

  searchbykeyword(query: string): Observable<any> {
    return this.http.get<any>(`${this.apiurl}?s=${query}&apiKey=${this.apiKey}`);
  }
}

// getMovieByTitle(Title: string): Observable<Imovie> {
//   return this.http.get<Imovie>(`${this.apiurl}?t=${Title}&apiKey=${this.apiKey}`);
// }
