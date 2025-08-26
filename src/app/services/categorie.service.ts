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
export class CategorieService {

  constructor(private http: HttpClient) { }

  url : String ="http://localhost:8050/categorie"


  collectionCategorie():Observable<any>{
    return this.http.get(this.url+`/read`, head)
  }

  createCategorie(categori: any){
    return this.http.post(this.url+`/create`,categori , head)
  }

  updateCategorie(categori: any){
    return this.http.put(this.url+`/update`,categori , head)
  }

  deleteCategorie(id_cat: any){
    return this.http.get(this.url+`/delete/${id_cat}`, head)
  }


}
