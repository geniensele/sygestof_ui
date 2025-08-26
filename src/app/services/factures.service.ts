import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

const head= {
  headers: new HttpHeaders({
    'content-type':'application/json'
  })
}

@Injectable({
  providedIn: 'root'
})
export class FacturesService {

  constructor(private http : HttpClient) { }

  url : String ="http://localhost:8050/facture"

  collectionFacture():Observable<any>{
    return this.http.get(this.url+`/read`,head)
  }

  collectionModFact():Observable<any>{
    return this.http.get(this.url+`/readmod`,head)
  }

  createFacture(factures : any){
    return this.http.post(this.url+`/create`,factures)
  }
  createFact(model: any){
    return this.http.post(this.url+`/createMod`,model)
  }

  updateFacture(factures:any){
    return this.http.put(this.url+`/update`,factures, head)
  }

  deleteFacture(idfacture: any){
    return this.http.get(this.url+`/delete/${idfacture}`, head)
  }


}
