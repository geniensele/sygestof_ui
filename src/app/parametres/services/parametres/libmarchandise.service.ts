import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { libMarchandiseModel } from 'src/app/models/parametres/LibmarchandiseModel';
import { environment } from 'src/environments/environment';

const headers = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  })
};

@Injectable({
  providedIn: 'root'
})
export class LibmarchandiseService {

  constructor(private http: HttpClient) { }

  baseurl: string = environment.API_URL;

  collections(): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/libmarchandise/collections`, headers);
  }

  saveLibmarchandise(data: libMarchandiseModel): Observable<libMarchandiseModel> {
    return this.http.post<libMarchandiseModel>(`${this.baseurl}/libmarchandise/saveLibmarchandise`,data, headers);
  }

  updateLibmarchandise(data: libMarchandiseModel): Observable<libMarchandiseModel> {
    return this.http.put<libMarchandiseModel>(`${this.baseurl}/libmarchandise/updateLibmarchandise`,data, headers);
  }
}
