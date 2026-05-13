import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LookupResponse } from '../DTOs/LookupResponse';

@Injectable({
  providedIn: 'root',
})
export class Businesspartnerservices {

  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;


  getLocationList() {
    return this.http.get<any>(`${this.apiUrl}/BusinessPartner/getmaster`);
  }

  saveBusinessPartner(request: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/BusinessPartner/bp-create`, request);
  }


}
