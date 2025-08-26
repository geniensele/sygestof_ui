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
export class ClientService {

  constructor(private http: HttpClient) { }

  url : String= "http://localhost:8050/client"


  collectionClient():Observable<any>{
    return this.http.get(this.url+`/read`, head)
  }

  createClient(client : any){
    return this.http.post(this.url+`/create`, client)
  }

  updateClient(client : any){
    return this.http.put(this.url+`/update`,client , head)
  }

  deleteClient(idclient: any){
    return this.http.get(this.url+`/delete/${idclient}`, head)
  }


}
