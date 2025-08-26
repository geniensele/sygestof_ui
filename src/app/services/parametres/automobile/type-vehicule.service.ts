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
export class TypeVehiculeService {

  constructor(private http: HttpClient) { }

collections(): Observable<any> {
    return this.http.get<any>(`${environment.API_URL}/typevehicule/collections`,headers);
  }

findByID(id:number): Observable<any> {
  return this.http.get<any>(`${environment.API_URL}/typevehicule/findByID/${id}`,headers);
  }
}
