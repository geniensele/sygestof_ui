import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

const head={
  headers: new HttpHeaders({
    'content-type':'application/json'
  })
}

@Injectable({
  providedIn: 'root'
})
export class FournisseurService {

  constructor(private http : HttpClient) { }

  url: String= "http://localhost:8050/fournisseur"


  collectionFsseur():Observable<any>{
    return this.http.get(this.url+`/read`,head)
  }

  createFsseur(fournisseur: any){
    return this.http.post(this.url+`/create`, fournisseur)
  }

  updateFsseur(fournisseur:any){
    return this.http.put(this.url+`/update`,fournisseur, head)
  }

  deleteFsseur(id_fsseur: any){
    return this.http.get(this.url+`/delete/${id_fsseur}`,head)
  }


}
