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
export class FlexpayApiService {

  constructor(
    private http: HttpClient
  ) { }
  baseurl: string = environment.API_URL;
  create(data: any) {
    return this.http.post(this.baseurl + "/flexpayapi/create", data, headers);
  }

  Colletions(): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/flexpayapi/collections`, headers);
  }

  update(data: any) {
    return this.http.put(this.baseurl + "/flexpayapi/update", data, headers);
  }

}
