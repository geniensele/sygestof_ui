import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

const head={
  headers: new HttpHeaders({
    'content-type' : 'application/json'
  })
}

@Injectable({
  providedIn: 'root'
})
export class ApprovisionementService {

  constructor(
    private http : HttpClient,
  ) { }

  url : String="http://localhost:8050/approvisionement"


collectionApprov():Observable<any>{
  return this.http.get(this.url+`/read`,head)
}

collectionApprovby(idfsseur: any):Observable<any>{
  return this.http.get(this.url+`/readMod/${idfsseur}`,head)
}

createApprov(model: any){
  return this.http.post(this.url+`/createMod`,model)
}

createApprov2(model: any, model2: any){
  let formData : FormData = new FormData();
  formData.append("model", new Blob([JSON.stringify(model)], {type: "application/json"}));
  formData.append("model2", new Blob([JSON.stringify(model2)], {type: "application/json"}));

  return this.http.post(this.url+`/create`,formData)
}

updateApprov(approvis: any){
  return this.http.put(this.url+`/update`,approvis,head)
}

deleteApprov(id_approv:any){
  return this.http.get(this.url+`/delete/${id_approv}`,head)
}


}