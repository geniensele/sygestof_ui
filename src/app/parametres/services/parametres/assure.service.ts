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

export class AssureService {

  constructor(private http: HttpClient) { }

  assRecherche(search: string): Observable<any> {
    return this.http.get<any>(`${environment.API_URL}/assure/collection?Search=${search}`, headers);
  }
  allpersassure(type: number): Observable<any> {
    return this.http.get<any>(`${environment.API_URL}/assure/allcollection?type=${type}`, headers);
  }
  findpersassure(id: number): Observable<any> {
    return this.http.get<any>(`${environment.API_URL}/assure/findcollection?id=${id}`, headers);
  }
  findpersassureMail(name: string): Observable<any> {
    return this.http.get<any>(`${environment.API_URL}/assure/findcollectionMail?username=${name}`, headers);
  }
  addAssure(value: any): Observable<any> {
    return this.http.post<any>(`${environment.API_URL}/assure/create`, value, headers);
  }
  editAssure(value: any): Observable<any> {
    return this.http.put<any>(`${environment.API_URL}/assure/update`, value, headers);
  }
}
