import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

const head={
  headers: new HttpHeaders({
    'content-type': 'application/json'
  })
}

@Injectable({
  providedIn: 'root'
})
export class RolesService {

  constructor(private http: HttpClient) { }

  url :String ="http://localhost:8050/role"

  collectionRoles():Observable<any>{
    return this.http.get(this.url+`/read`,head)
  }

  createRoles(roles: any){
    return this.http.post(this.url+`/create`,roles)
  }

  updateRoles(roles:any){
    return this.http.put(this.url+`/update`,roles , head)
  }

  deleteRoles(idrole){
    return this.http.get(this.url+`/delete/${idrole}`,head)
  }

  etatdroit(idrole):Observable<any>{
    return this.http.get(this.url+`/readdroit/${idrole}`,head)
  }



}
