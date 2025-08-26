import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

const head= {
  headers: new HttpHeaders({
    'content-type': 'application/json'
  })
}

@Injectable({
  providedIn: 'root'
})
export class MenuRoleService {

  constructor(private http : HttpClient) { }

  url: String ="http://localhost:8050/menu_role"

  collectionMenuRole():Observable<any>{
    return this.http.get(this.url+`/read`,head)
  }

  createMenuRole(mrole: any){
    return this.http.post(this.url+`/create`,mrole)
  }

  updateMenuRole(mrole: any){
    return this.http.put(this.url+`/update`,mrole, head)
  }

  deleteMenuRole(id:any){
    return this.http.get(this.url+`/delete/${id}`, head)
  }



}
