import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "src/environments/environment";

const headers = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  })
};

@Injectable({
  providedIn: 'root'
})

export class IntermediaireService {

  constructor(
    private http: HttpClient
  ) { }

  baseurl: string = environment.API_URL;

  save(data: any) {
    return this.http.post(this.baseurl + "/intermediaire/save", data, headers);
  }

  Colletions(): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/intermediaire/listIntermediaire`, headers);
  }

  detail(username: any): Observable<any> {
    return this.http.get(`${this.baseurl}/intermediaire/detail/${username}`, headers);
  }

}
