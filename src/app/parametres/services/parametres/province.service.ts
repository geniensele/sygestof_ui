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

export class ProvinceService {

  constructor(
    private http: HttpClient
  ) { }

  baseurl: string = environment.API_URL + "/province";

  Colletions(page: number, size: number, search?: string): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/collections/${page}/${size}?search=${search}`, headers);
  }

  AllColletions(): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/allprovince`, headers);
  }
  create(data: any) {
    return this.http.post(this.baseurl + "/create", data, headers);
  }

  update(data: any) {
    return this.http.put(this.baseurl + "/update", data, headers);
  }

}
