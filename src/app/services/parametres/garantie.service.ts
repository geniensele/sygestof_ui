import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { garantieModel } from 'src/app/models/parametres/garantieModel';
import { environment } from 'src/environments/environment';

const headers = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  })
};

@Injectable({
  providedIn: 'root'
})
export class GarantieService {

  constructor(private http: HttpClient) { }

  baseurl: string = environment.API_URL;

  collections(): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/garantie/collections`, headers);
  }

  saveGarantie(data: garantieModel): Observable<garantieModel> {
    return this.http.post<garantieModel>(`${this.baseurl}/garantie/saveGarantie`,data, headers);
  }

  updateGarantie(data: garantieModel): Observable<garantieModel> {
    return this.http.put<garantieModel>(`${this.baseurl}/garantie/updateGarantie`,data, headers);
  }
}
