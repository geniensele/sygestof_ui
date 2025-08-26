import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

const headers = {
  headers: new HttpHeaders({
    'Content-Type': 'multipart/form-data',
  })
};

@Injectable({
  providedIn: 'root'
})

export class certificatService {

  constructor(private http: HttpClient) { }

  uploadFile(data: FormData): Observable<any> {
    return this.http.post(`${environment.API_URL}/upload`, data);
  }

}
