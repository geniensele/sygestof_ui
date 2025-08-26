import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "src/environments/environment";
//import { userLogin } from "../models/userlogin";

const headers = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  })
};

@Injectable({
  providedIn: 'root'
})

export class AuthService {

  constructor(
    private http: HttpClient
  ) { }

  baseurl: string = environment.API_URL;

  login(credentials: Credential) {
    return this.http.post(this.baseurl + "/signin", credentials, headers);
  }

  Colletions(page: number, size: number, search?: string): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/users/${page}/${size}?search=${search}`, headers);
  }

  create(data: any) {
    return this.http.post(this.baseurl + "/signup", data, headers);
  }

  detail(username: any): Observable<any> {
    return this.http.get(`${this.baseurl}/users/detail/${username}`, headers);
  }

  update(data: any) {
    return this.http.put(this.baseurl + "/users/update", data, headers);
  }

  changeStatus(codebanque: any): Observable<any> {
    return this.http.get(`${this.baseurl}/status/${codebanque}`, headers);
  }

/*   changePassword(model : userLogin): Observable<any> {
    return this.http.post(this.baseurl + "/users/changepassword", model, headers);
  } */
  saveUserPortail(data : any): Observable<any> {
    return this.http.post(this.baseurl + "/userportail/saveUserPortail", data, headers);
  }
}
