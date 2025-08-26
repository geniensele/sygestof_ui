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
export class UtilisateurService {

  constructor(private http: HttpClient) { }

  url: String="http://localhost:8050/utilisateur"

  collectionUtil():Observable<any>{
    return this.http.get(this.url+`/read`, head)
  }

  createUtil(utilisat: any){
    return this.http.post(this.url+`/create`, utilisat)
  }

  updateUtil(utilisat: any){
    return this.http.put(this.url+`/update`,utilisat, head)
  }

  insertUtil(utilisat: any){
    return this.http.post(this.url+`/insertion`,utilisat)
  }

  deleteUtil(id_util : any){
    return this.http.get(this.url+`/delete/${id_util}`, head)
  }

  changeStatut(id_util: any):Observable<any>{
    return this.http.get(this.url+`/changestatus/${id_util}`, head)
  }



}
