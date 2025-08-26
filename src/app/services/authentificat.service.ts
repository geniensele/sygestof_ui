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
export class AuthentificatService {

  constructor(private http: HttpClient) { }

  url : String= "http://localhost:8050/authentificat"


collectionAuthentificat():Observable<any>{
  return this.http.get(this.url+`/read`,head)
}

createAuthentficat(auth:any){
  return this.http.post(this.url+`/create`, auth)
}

updateAuthentificat(auth: any){
  return this.http.put(this.url+`/update`, auth, head)
}

deleteAuthificat(id_auth:any){
  return this.http.get(this.url+`/delete/${id_auth}`,head)
}



}
