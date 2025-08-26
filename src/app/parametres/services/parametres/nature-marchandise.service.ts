import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { natureMarchModel } from 'src/app/models/parametres/natureMarchandiseModel';
import { environment } from 'src/environments/environment';

const headers = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  })
};

@Injectable({
  providedIn: 'root'
})
export class NatureMarchandiseService {

  constructor(private http: HttpClient) { }

  baseurl: string = environment.API_URL;

  collections(): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/natureMarchandise/collections`, headers);
  }

  saveNatureMarchandise(data: natureMarchModel): Observable<natureMarchModel> {
    return this.http.post<natureMarchModel>(`${this.baseurl}/natureMarchandise/saveNatureMarchandise`,data, headers);
  }

  updateNatureMarchandise(data: natureMarchModel): Observable<natureMarchModel> {
    return this.http.put<natureMarchModel>(`${this.baseurl}/natureMarchandise/updateNatureMarchandise`,data, headers);
  }


}
