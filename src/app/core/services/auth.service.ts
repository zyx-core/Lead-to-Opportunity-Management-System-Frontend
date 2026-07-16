import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { jwtDecode } from 'jwt-decode';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginRequest } from '../../shared/models/auth/login-request.model';
import { LoginResponse } from '../../shared/models/auth/login-response.model';
import { RegisterRequest } from '../../shared/models/auth/register-request.model';
import { JwtPayload } from '../../shared/models/auth/jwt-payload.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/auth`;

  
  login(request: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(
      `${this.apiUrl}/login`,
      request
    );
  }

  register(request: RegisterRequest): Observable<void> {
    return this.http.post<void>(
      `${this.apiUrl}/register`,
      request
    );
  }

 
  saveToken(token: string): void {
    localStorage.setItem('token', token);
  }

 
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  
  logout(): void {
    localStorage.removeItem('token');
  }

  
  isLoggedIn(): boolean {
    return this.getToken() !== null;
  }

  getDashboardRoute(): string {
    const role = this.getRole();
    console.log(role);
    if(role == 'Admin') return '/admin/dashboard';
    else if(role == 'Manager') return '/manager/dashboard';
    return '/employee/dashboard';
  }

 
  private decodeToken(): JwtPayload | null {
    const token = this.getToken();
    if (!token) {
      return null;
    }
    return jwtDecode<JwtPayload>(token);
  }

  getRole(): string | null {

    const payload: any = this.decodeToken();

    return payload?.[
      'http://schemas.microsoft.com/ws/2008/06/identity/claims/role'
    ] ?? null;

}

  
 getEmail(): string | null {

    const payload: any = this.decodeToken();

    return payload?.[
      'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'
    ] ?? null;

}

 
 getUserId(): number | null {

    const payload: any = this.decodeToken();

    const id = payload?.[
      'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'
    ];

    return id ? Number(id) : null;

}

  isAuthenticated(): boolean{
    return this.getToken() != null;
  }
}