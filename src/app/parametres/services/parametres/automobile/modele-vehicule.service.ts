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
export class ModeleVehiculeService {

  constructor(private http: HttpClient) { }

collections(): Observable<any> {
    return this.http.get<any>(`${environment.API_URL}/modelevehicule/collections`,headers);
  }

findByID(id:number): Observable<any> {
  return this.http.get<any>(`${environment.API_URL}/modelevehicule/findByID/${id}`,headers);
  }

findByModeleVehicule(code_marque:number): Observable<any> {
  return this.http.get<any>(`${environment.API_URL}/modelevehicule/findByModeleVehicule/${code_marque}`,headers);
  }

}
