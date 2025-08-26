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

export class TarifAutomobileService {

  constructor(
    private http: HttpClient
  ) { }

  baseurl: string = environment.API_URL;

  Colletions(categorie: any): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/tarifAutomobile/collections/${categorie}`, headers);
  }

  detail(id: any): Observable<any> {
    return this.http.get(`${this.baseurl}/tarifAutomobile/detail/${id}`, headers);
  }

  create(data: any) {
    return this.http.post(this.baseurl + "/tarifAutomobile/create", data, headers);
  }

  update(data: any) {
    return this.http.put(this.baseurl + "/tarifAutomobile/update", data, headers);
  }

}
