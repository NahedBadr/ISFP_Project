// import { Injectable } from '@angular/core';
// @Injectable({
//   providedIn: 'root',
// })
// export class AuthService {
//   public fixedcode = { username: 'nahed', password: '123456', Email: 'nahed123@gmail.com' };
//   private TOKEN = 'userToken';

//   constructor() {}

//   login(username: string, password: string, Email: string): boolean {
//     return (
//       username === this.fixedcode.username &&
//       password === this.fixedcode.password &&
//       Email === this.fixedcode.Email
//     );
//   }

//   getUserLogged(): boolean {
//     return localStorage.getItem(this.TOKEN) === 'true';
//   }

//   logout(): void {
//     localStorage.removeItem(this.TOKEN);
//   }
// }

// calling api

// import { Injectable, inject, PLATFORM_ID } from '@angular/core';
// import { isPlatformBrowser } from '@angular/common';
// import { HttpClient, HttpHeaders } from '@angular/common/http';
// import { Observable, map, catchError, throwError } from 'rxjs';

// @Injectable({
//   providedIn: 'root',
// })
// export class AuthService {
//   private loginUrl = 'http://faresapi.runasp.net/api/Account/login';
//   private registerUrl = 'http://faresapi.runasp.net/api/Account/register';
//   userData: any;
//   private readonly platformId = inject(PLATFORM_ID);

//   constructor(private http: HttpClient) {}

//   // ✅ login مع تخزين التوكن
//   login(data: { username: string; password: string }): Observable<any> {
//     const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
//     return this.http
//       .post(this.loginUrl, data, { headers })
//       .pipe(
//         map((response: any) => {
//           // ✅ نتأكد إننا في المتصفح (مش السيرفر) قبل ما نستعمل localStorage
//           if (isPlatformBrowser(this.platformId) && response.token) {
//             localStorage.setItem('token', response.token);
//           }
//           return {
//             token: response.token || 'mock-jwt-token',
//             user: response.user || {},
//           };
//         }),
//         catchError((err) => {
//           console.error('Login API error:', err);
//           return throwError(() => err);
//         })
//       );
//   }

//   // ✅ get token
//   getToken(): string | null {
//     if (isPlatformBrowser(this.platformId)) {
//       return localStorage.getItem('token');
//     }
//     return null;
//   }

//     isLoggedIn(): boolean {
//     if (isPlatformBrowser(this.platformId)) {
//       return !!localStorage.getItem('Token');
//     }
//     return false;
//   }

//   // ✅ logout
//   logout(): void {
//     if (isPlatformBrowser(this.platformId)) {
//       localStorage.removeItem('token');
//     }
//   }
// }

import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private TOKEN = 'userToken';
  private userregisted = 'registeredUser';
  // name
  private USERNAME = 'username';

  private usernameSubject = new BehaviorSubject<string | null>(localStorage.getItem(this.USERNAME));
  username$ = this.usernameSubject.asObservable();

  constructor() {}

  register(user: { username: string; password: string; email: string }) {
    localStorage.setItem(this.userregisted, JSON.stringify(user));
  }

  login(username: string, password: string, email: string): boolean {
    const storedUser = localStorage.getItem(this.userregisted);
    if (storedUser) {
      const user = JSON.parse(storedUser);
      if (username === user.username && password === user.password && email === user.email) {
        localStorage.setItem(this.TOKEN, 'true');

        // name
        localStorage.setItem(this.USERNAME, username);
        this.usernameSubject.next(username);
        return true;
      }
    }
    return false;
  }

  getUserLogged(): boolean {
    return localStorage.getItem(this.TOKEN) === 'true';
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN);
    localStorage.removeItem(this.USERNAME);
    this.usernameSubject.next(null);
  }
  // name
  getUserName(): string | null {
    return localStorage.getItem(this.USERNAME);
  }
}
