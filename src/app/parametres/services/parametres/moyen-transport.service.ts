import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { moyenTransportModel } from 'src/app/models/parametres/moyenTransportModel';
import { environment } from 'src/environments/environment';

const headers = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  })
};


@Injectable({
  providedIn: 'root'
})
export class MoyenTransportService {

  constructor(private http: HttpClient) { }

  baseurl: string = environment.API_URL;

  collections(): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/moyentransport/collections`, headers);
  }

  saveMoyenTransport(data: moyenTransportModel): Observable<moyenTransportModel> {
    return this.http.post<moyenTransportModel>(`${this.baseurl}/moyentransport/saveMoyenTransport`,data, headers);
  }

  updateMoyenTransport(data: moyenTransportModel): Observable<moyenTransportModel> {
    return this.http.put<moyenTransportModel>(`${this.baseurl}/moyentransport/updateMoyenTransport`,data, headers);
  }
}
