import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { environment } from 'src/environments/environment';

const headers = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  })
};

@Injectable({
  providedIn: 'root'
})
export class ProfessionService {

  constructor(private http: HttpClient) { }

    allcollection(): Observable<any> {
    return this.http.get<any>(`${environment.API_URL}/profession/collection`,headers);
  }
  findcollection(id:number): Observable<any> {
    return this.http.get<any>(`${environment.API_URL}/profession/findcollection?id=${id}`,headers);
  }
  add(value: any): Observable<any> {
    return this.http.post<any>(`${environment.API_URL}/profession/create`, value,headers);
  }
  edit(id: number,value: any): Observable<any> {
    return this.http.put<any>(`${environment.API_URL}/profession/update/${id}`, value,headers);
  }
}
