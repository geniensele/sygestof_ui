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
export class NatureMarchandiseService {

  constructor(private http: HttpClient) { }

  baseurl: string = environment.API_URL;

  collections(): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/natureMarchandise/collections`, headers);
  }


}
