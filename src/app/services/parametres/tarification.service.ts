import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { tarifModel } from 'src/app/models/AppModels';
import { environment } from 'src/environments/environment';

const headers = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  })
};

@Injectable({
  providedIn: 'root'
})
export class TarificationService {

  constructor(private http: HttpClient) { }

  listTarif(codetypetarif: number, codemt: string): Observable<tarifModel[]> {
    return this.http.get<tarifModel[]>(`${environment.API_URL}/tarification/collection?codetypetarif=${codetypetarif}&codemt=${codemt}`, headers);
  }
  addTarif(value: any): Observable<any> {
    return this.http.post<any>(`${environment.API_URL}/tarification/create`, value, headers);
  }
  editTarif(value: any): Observable<any> {
    return this.http.put<any>(`${environment.API_URL}/tarification/update/${value.codetarif}`, value, headers);
  }
}
