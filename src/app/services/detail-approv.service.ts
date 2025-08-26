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
export class DetailApprovService {

  constructor(private http : HttpClient) { }

  url: String ="http://localhost:8050/detailapprov"


  collectionDetApprov(idapprov: any):Observable<any>{
    return this.http.get(this.url+`/read/${idapprov}`, head)
  }

  createDetApprov(detapprov:any){
    return this.http.post(this.url+`/create`,detapprov)
  }

  updateDetApprov(detapprov:any){
    return this.http.put(this.url+`/update`,detapprov, head)
  }

  deleteDetApprov(iddetapprov: any){
    return this.http.get(this.url+`/delete/${iddetapprov}`,head)
  }

  impressionDetFactBy(idapprov:any):Observable<any>{
    return this.http.get(this.url+`/impressionbyapprov/${idapprov}`,head)
  }


}
