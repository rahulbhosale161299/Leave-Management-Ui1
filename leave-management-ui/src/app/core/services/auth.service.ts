// import { Injectable, inject } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable, BehaviorSubject, throwError } from 'rxjs';
// import { map, catchError, tap, switchMap } from 'rxjs/operators';
// import { Router } from '@angular/router';
// import { jwtDecode } from 'jwt-decode';
// import { environment } from '../../../environments/environment';
// import {
//   LoginRequest,
//   RegisterRequest,
//   ChangePasswordRequest,
//   ForgotPasswordRequest,
//   ResetPasswordRequest,
//   AuthResponse,
//   UserResponse
// } from '../models/auth.model';

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthService {
//   private http = inject(HttpClient);
//   private router = inject(Router);

//   private apiUrl = environment.apiUrl;
//   private tokenKey = environment.tokenKey;
//   private refreshTokenKey = environment.refreshTokenKey;
//   private userKey = environment.userKey;

//   private currentUserSubject = new BehaviorSubject<UserResponse | null>(null);
//   public currentUser$ = this.currentUserSubject.asObservable();

//   constructor() {
//     this.loadStoredUser();
//   }

//   private loadStoredUser(): void {
//     const user = localStorage.getItem(this.userKey);
//     if (user) {
//       this.currentUserSubject.next(JSON.parse(user));
//     }
//   }

//   login(credentials: LoginRequest): Observable<AuthResponse> {
//     return this.http.post<AuthResponse>(`${this.apiUrl}/Auth/login`, credentials).pipe(
//       tap(response => this.handleAuthResponse(response)),
//       catchError(this.handleError)
//     );
//   }

//   register(userData: RegisterRequest): Observable<AuthResponse> {
//     return this.http.post<AuthResponse>(`${this.apiUrl}/Auth/register`, userData).pipe(
//       tap(response => this.handleAuthResponse(response)),
//       catchError(this.handleError)
//     );
//   }

//   refreshToken(): Observable<AuthResponse> {
//     const refreshToken = this.getRefreshToken();
//     if (!refreshToken) {
//       return throwError(() => new Error('No refresh token available'));
//     }
//     return this.http.post<AuthResponse>(`${this.apiUrl}/Auth/refresh-token`, JSON.stringify(refreshToken), {
//       headers: { 'Content-Type': 'application/json' }
//     }).pipe(
//       tap(response => this.handleAuthResponse(response)),
//       catchError(this.handleError)
//     );
//   }

//   logout(): Observable<any> {
//     return this.http.post(`${this.apiUrl}/Auth/logout`, {}).pipe(
//       tap(() => this.clearAuthData()),
//       catchError(this.handleError)
//     );
//   }

//   changePassword(request: ChangePasswordRequest): Observable<any> {
//     return this.http.post(`${this.apiUrl}/Auth/change-password`, request).pipe(
//       catchError(this.handleError)
//     );
//   }

//   forgotPassword(request: ForgotPasswordRequest): Observable<any> {
//     return this.http.post(`${this.apiUrl}/Auth/forgot-password`, request).pipe(
//       catchError(this.handleError)
//     );
//   }

//   resetPassword(request: ResetPasswordRequest): Observable<any> {
//     return this.http.post(`${this.apiUrl}/Auth/reset-password`, request).pipe(
//       catchError(this.handleError)
//     );
//   }

//   private handleAuthResponse(response: AuthResponse): void {
//     localStorage.setItem(this.tokenKey, response.token);
//     localStorage.setItem(this.refreshTokenKey, response.refreshToken);
//     localStorage.setItem(this.userKey, JSON.stringify(response.user));
//     this.currentUserSubject.next(response.user);
//   }

//   private clearAuthData(): void {
//     localStorage.removeItem(this.tokenKey);
//     localStorage.removeItem(this.refreshTokenKey);
//     localStorage.removeItem(this.userKey);
//     this.currentUserSubject.next(null);
//     this.router.navigate(['/login']);
//   }

//   getToken(): string | null {
//     return localStorage.getItem(this.tokenKey);
//   }

//   getRefreshToken(): string | null {
//     return localStorage.getItem(this.refreshTokenKey);
//   }

//   isLoggedIn(): boolean {
//     const token = this.getToken();
//     if (!token) return false;

//     try {
//       const decoded: any = jwtDecode(token);
//       const expirationDate = new Date(decoded.exp * 1000);
//       return expirationDate > new Date();
//     } catch {
//       return false;
//     }
//   }

//   getCurrentUser(): UserResponse | null {
//     return this.currentUserSubject.value;
//   }

//   hasRole(role: string): boolean {
//     const user = this.getCurrentUser();
//     if (!user) return false;

//     const roleMap: {[key: string]: number} = {
//       'Admin': 1,
//       'Manager': 2,
//       'Employee': 3
//     };

//     return user.role === roleMap[role];
//   }

//   private handleError(error: any): Observable<never> {
//     console.error('API Error:', error);
//     let errorMessage = 'An error occurred';

//     if (error.error?.errors) {
//       errorMessage = error.error.errors.join(', ');
//     } else if (error.error?.message) {
//       errorMessage = error.error.message;
//     } else if (error.message) {
//       errorMessage = error.message;
//     }

//     return throwError(() => new Error(errorMessage));
//   }
// }

import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { environment } from '../../../environments/environment';
import {
  LoginRequest,
  RegisterRequest,
  ChangePasswordRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  AuthResponse,
  UserResponse,
} from '../models/auth.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID); // Inject platform ID to check environment

  private apiUrl = environment.apiUrl;
  private tokenKey = environment.tokenKey;
  private refreshTokenKey = environment.refreshTokenKey;
  private userKey = environment.userKey;

  private currentUserSubject = new BehaviorSubject<UserResponse | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor() {
    // Only access localStorage in browser environment
    if (isPlatformBrowser(this.platformId)) {
      this.loadStoredUser();
    }
  }

  private loadStoredUser(): void {
    // This will only be called in browser environment now
    const user = localStorage.getItem(this.userKey);
    if (user) {
      try {
        this.currentUserSubject.next(JSON.parse(user));
      } catch (e) {
        console.error('Failed to parse stored user', e);
        this.clearAuthData();
      }
    }
  }

  login(credentials: LoginRequest): Observable<AuthResponse> {
    debugger;
    return this.http.post<AuthResponse>(`${this.apiUrl}/Auth/login`, credentials).pipe(
      tap((response) => this.handleAuthResponse(response)),
      catchError(this.handleError),
    );
  }

  register(userData: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/Auth/register`, userData).pipe(
      tap((response) => this.handleAuthResponse(response)),
      catchError(this.handleError),
    );
  }

  refreshToken(): Observable<AuthResponse> {
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) {
      return throwError(() => new Error('No refresh token available'));
    }
    return this.http
      .post<AuthResponse>(`${this.apiUrl}/Auth/refresh-token`, JSON.stringify(refreshToken), {
        headers: { 'Content-Type': 'application/json' },
      })
      .pipe(
        tap((response) => this.handleAuthResponse(response)),
        catchError(this.handleError),
      );
  }

  logout(): Observable<any> {
    // Only make API call if we're in browser and have token
    if (isPlatformBrowser(this.platformId) && this.getToken()) {
      return this.http.post(`${this.apiUrl}/Auth/logout`, {}).pipe(
        tap(() => this.clearAuthData()),
        catchError((error) => {
          this.clearAuthData();
          return throwError(() => error);
        }),
      );
    } else {
      this.clearAuthData();
      // Fixed: Create proper Observable that completes immediately
      return new Observable((subscriber) => {
        subscriber.next(null); // Provide a value
        subscriber.complete();
      });
    }
  }

  changePassword(request: ChangePasswordRequest): Observable<any> {
    return this.http
      .post(`${this.apiUrl}/Auth/change-password`, request)
      .pipe(catchError(this.handleError));
  }

  forgotPassword(request: ForgotPasswordRequest): Observable<any> {
    return this.http
      .post(`${this.apiUrl}/Auth/forgot-password`, request)
      .pipe(catchError(this.handleError));
  }

  resetPassword(request: ResetPasswordRequest): Observable<any> {
    return this.http
      .post(`${this.apiUrl}/Auth/reset-password`, request)
      .pipe(catchError(this.handleError));
  }

  private handleAuthResponse(response: AuthResponse): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.tokenKey, response.token);
      localStorage.setItem(this.refreshTokenKey, response.refreshToken);
      localStorage.setItem(this.userKey, JSON.stringify(response.data.user));
    }
    this.currentUserSubject.next(response.data.user);
  }

  private clearAuthData(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(this.tokenKey);
      localStorage.removeItem(this.refreshTokenKey);
      localStorage.removeItem(this.userKey);
    }
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem(this.tokenKey);
    }
    return null;
  }

  getRefreshToken(): string | null {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem(this.refreshTokenKey);
    }
    return null;
  }

  isLoggedIn(): boolean {
    const token = this.getToken();
    if (!token) return false;

    try {
      const decoded: any = jwtDecode(token);
      const expirationDate = new Date(decoded.exp * 1000);
      return expirationDate > new Date();
    } catch {
      return false;
    }
  }

  getCurrentUser(): UserResponse | null {
    debugger;
    return this.currentUserSubject.value;
  }

hasRole(role: string): boolean {
  const user = this.getCurrentUser();
  if (!user) return false;

  const roleMap: { [key: string]: number } = {
    admin: 1,
    Manager: 2,
    Employee: 3,
  };

  return user.role === roleMap[role.toLowerCase()] || user.role === roleMap[role];
}

  private handleError(error: any): Observable<never> {
    console.error('API Error:', error);
    let errorMessage = 'An error occurred';

    if (error.error?.errors) {
      errorMessage = error.error.errors.join(', ');
    } else if (error.error?.message) {
      errorMessage = error.error.message;
    } else if (error.message) {
      errorMessage = error.message;
    }

    return throwError(() => new Error(errorMessage));
  }
}
