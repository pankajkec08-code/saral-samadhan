import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';
import { Router } from '@angular/router';
@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private tokenKey = 'access_token';

  constructor(private http: HttpClient, private router: Router) { }
  private apiUrl = environment.apiUrl;


  login(credentials: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/login`, credentials).pipe(
      tap((response: any) => {
        console.log('token ', response.result.token);
        this.setToken(response.result.token); // Store the received token
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    this.router.navigate(['/login']);
  }

  public setToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  public getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  public isLoggedIn(): boolean {

    // if (typeof localStorage !== 'undefined') {
    return !!this.getToken();
    //}
    //return false;
    // Add logic to check if the token is present and not expired


  }

}
