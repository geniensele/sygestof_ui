import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

const head ={
  headers: new HttpHeaders({
    'content-type' : 'application/json'
  })
}

@Injectable({
  providedIn: 'root'
})
export class MenuService {

  constructor(private http: HttpClient) { }

  url: String ="http://localhost:8050/menu"


  collectionMenu():Observable<any>{
    return this.http.get(this.url+`/read`, head)
  }

  createMenu(menus:any){
    return this.http.post(this.url+`/create`,menus)
  }

  updateMenu(menus: any){
    return this.http.put(this.url+`/update`, menus, head)
  }

  deleteMenu(id_menu){
    return this.http.get(this.url+`/delete/${id_menu}`, head)
  }



}
