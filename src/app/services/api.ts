import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { LookupResponse } from '../DTOs/LookupResponse';

@Injectable({
  providedIn: 'root',
})
export class ApiService {


  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  ApiTest(): Observable<any> {
    return this.http.get(`${this.apiUrl}/Location/getalllocation`);
  }
  getLocationList(): Observable<LookupResponse[]> {
    return this.http.get<LookupResponse[]>(`${this.apiUrl}/Location/getlocationlist`);
  }

}