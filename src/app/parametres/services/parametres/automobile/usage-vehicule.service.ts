import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

const headers = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  })
};

@Injectable({
  providedIn: 'root'
})
export class UsageVehiculeService {

  constructor(private http: HttpClient) { }

  collections(): Observable<any> {
    return this.http.get<any>(`${environment.API_URL}/usagevehicule/collections`,headers);
  }

findByID(id:any): Observable<any> {
  return this.http.get<any>(`${environment.API_URL}/usagevehicule/findByID/${id}`,headers);
  }
add(value: any): Observable<any> {
  return this.http.post<any>(`${environment.API_URL}/usagevehicule/saveUsageVehicule`, value, headers);
}
edit(value: any): Observable<any> {
  return this.http.put<any>(`${environment.API_URL}/usagevehicule/updateUsageVehicule`, value, headers);
}
}
