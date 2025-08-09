import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { User, UserInfo } from '../models/user'; // Fixed: Single import for both User and UserInfo
import { environment } from '../../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = environment.examApiUrlBase;
  private currentUserSubject = new BehaviorSubject<UserInfo | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();
  private http = inject(HttpClient);
  private router = inject(Router);

  constructor() { }

  login(credentials: { email: string; password: string }): Observable<User> {
    return this.http.post<User>(this.apiUrl + environment.ExamApiRoutes.Auth.login, credentials, { withCredentials: true }).pipe(
      tap(
        {
          next:()=>this.loadCurrentUser()
        }
      )
    );
  }

  register(userData: Omit<User, 'id'>): Observable<User> {
    return this.http.post<User>(this.apiUrl + environment.ExamApiRoutes.Auth.register, userData);
  }

  logout(): Observable<{ message: string }> {
    debugger
    return this.http.post<{ message: string }>(this.apiUrl + environment.ExamApiRoutes.Auth.logout, {}, { withCredentials: true }).pipe(
      tap(() => {
        this.currentUserSubject.next(null);
        this.router.navigate(['/auth/login']); 
      })
    );
  }

  hasRole(role: string,user:UserInfo): boolean {
console.log("-----------------------------------")

  console.log(user);
  console.log(user?.role);

  if (!user || !user.role) {
    return false;
  }

  // Always treat currentUser.role as array
  if (Array.isArray(user.role)) {
    return user.role.includes(role);
  }

  // Fallback if somehow role is a string
  if (typeof user.role === 'string') {
    return user.role === role;
  }

  return false;
}


  // Used by route guards and components to check login state
  isAuthenticated(): boolean {
    return !!this.currentUserSubject.value;
  }

 
  loadCurrentUser(): Observable<UserInfo> {
    return this.http.get<UserInfo>(this.apiUrl + environment.ExamApiRoutes.Auth.me, { withCredentials: true }).pipe(
      tap({
        next: (user) =>{if(!user) {this.currentUserSubject.next(user)}},
        error: () => this.currentUserSubject.next(null)
      })
    );
  }

  // Get current user value synchronously
  getCurrentUser(): UserInfo | null {
    return this.currentUserSubject.value;
  }

  // Initialize user on app start
 initializeUser(): Observable<UserInfo> {
    return this.loadCurrentUser();
  }
}