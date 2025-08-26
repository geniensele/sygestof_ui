import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

const head ={
  headers: new HttpHeaders({
    'content-type':'application/json'
  })
}

@Injectable({
  providedIn: 'root'
})
export class DetailFactureService {

  constructor(private http : HttpClient) { }

  url : String="http://localhost:8050/detailfacture"

  collectionDetFact():Observable<any>{
    return this.http.get(this.url+`/read`,head)
  }

  collectDetFactBy(idfacture:any):Observable<any>{
    return this.http.get(this.url+`/readmod/${idfacture}`,head)
  }
/* 
  impressionDetFactBy(idfacture:any):Observable<any>{
    return this.http.get(this.url+`/impressionbyfact/${idfacture}`,head)
  } 
  impressionDetFactBy(idfacture: number): Observable<any> {
  return this.http.get(`http://localhost:8050/detailfacture/impressionbyfact/${idfacture}`, {
    responseType: 'text'  // 👈 Important ici !
  });
}*/

impressionDetFactBy(idfacture: number): Observable<{ report: string }> {
  return this.http.get<{ report: string }>(
    `http://localhost:8050/detailfacture/impressionbyfact/${idfacture}`
  );
}



  createDetFact(detfacture: any){
    return this.http.post(this.url+`/create`, detfacture)
  }

  updateDetFact(detfacture:any){
    return this.http.put(this.url+`/update`,detfacture, head)
  }

  deleteDetFact(iddetfacture: any){
    return this.http.get(this.url+`/delete/${iddetfacture}`, head)
  }


}
