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

export class MenuService {

  constructor(
    private http: HttpClient
  ) { }

  baseurl: string = environment.API_URL + "/menu";

  Colletions(page: number, size: number, search?: string): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/collections/${page}/${size}?search=${search}`, headers);
  }

  AllColletions(): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/listemenu`, headers);
  }

  create(data: any) {
    return this.http.post(this.baseurl + "/create", data, headers);
  }

  update(data: any) {
    return this.http.put(this.baseurl + "/update", data, headers);
  }

  changeStatus(codemenu: number): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/status/${codemenu}`, headers);
  }

  profilMenus(codeprofil: number): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/profilMenus/${codeprofil}`, headers);
  }

  addProfilMenu(codeprofile: number, menus: number[]) {
    return this.http.post(`${this.baseurl}/addProfilMenu/${menus}?codeprofile=${codeprofile}`, headers);
  }

}
