import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { conversionModel } from 'src/app/models/AppModels';
import { environment } from 'src/environments/environment';
const headers = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  })
};
@Injectable({
  providedIn: 'root'
})
export class CoursdeChangeService {
  constructor(
    private http: HttpClient
  ) { }
  baseurl: string = environment.API_URL;
  create(data: any) {
    return this.http.post(this.baseurl + "/coursdechange/create", data, headers);
  }

  Colletions(): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/coursdechange/collections`, headers);
  }

  update(data: any) {
    return this.http.put(this.baseurl + "/coursdechange/update", data, headers);
  }
  collectiondevise(): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/coursdechange/devise`, headers);
  }
  convertMontant(codedevise: string,codedevisechange: string,montant: number): Observable<conversionModel> {
    return this.http.get<conversionModel>(`${this.baseurl}/coursdechange/convertMontant/${codedevise}/${codedevisechange}/${montant}`, headers);
  }
}
