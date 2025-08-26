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
export class MarqueVehiculeService {

  constructor(private http: HttpClient) { }

collections(): Observable<any> {
    return this.http.get<any>(`${environment.API_URL}/marquevehicule/collections`,headers);
  }

findByID(id:number): Observable<any> {
  return this.http.get<any>(`${environment.API_URL}/marquevehicule/findByID/${id}`,headers);
  }

findByMarqueTypeVehicule(code_type:number): Observable<any> {
  return this.http.get<any>(`${environment.API_URL}/marquevehicule/findByMarqueTypeVehicule/${code_type}`,headers);
  }
/* add(value: any): Observable<chargeFa> {
  return this.http.post<chargeFa>(`${environment.API_URL}/chargefa/saveChargeFa`, value, headers);
}
edit(value: any): Observable<chargeFa> {
  return this.http.put<chargeFa>(`${environment.API_URL}/chargefa/updateChargeFa`, value, headers);
} */
}
