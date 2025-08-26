import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { typeTaridModel } from 'src/app/models/parametres/TypeTarifModel';
import { environment } from 'src/environments/environment';

const headers = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  })
};

@Injectable({
  providedIn: 'root'
})
export class TypeTarifService {

  constructor(private http: HttpClient) { }

  baseurl: string = environment.API_URL;

  collections(): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/typetarif/collections`, headers);
  }

  saveTypeTarif(data: typeTaridModel): Observable<typeTaridModel> {
    return this.http.post<typeTaridModel>(`${this.baseurl}/typetarif/saveTypeTarif`, data, headers);
  }

  updateTypeTarif(data: typeTaridModel): Observable<typeTaridModel> {
    return this.http.put<typeTaridModel>(`${this.baseurl}/typetarif/updateTypeTarif`, data, headers);
  }

}
