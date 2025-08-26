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
export class TypeMarchandiseService {

  constructor(private http: HttpClient) { }

  listTypeMarchandise(): Observable<any> {
    return this.http.get<any>(`${environment.API_URL}/typeMarchandise/collection`, headers);
  }
}
