import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "src/environments/environment";

const headers = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  })
};

@Injectable({
  providedIn: 'root'
})

export class ParticulariteTarifAutomobileService {

  constructor(
    private http: HttpClient
  ) { }

  baseurl: string = environment.API_URL;

  _Colletions(Page: any,Size: any): Observable<any> {
    //return this.http.get<any>(`${this.baseurl}/categorieAutomobile/collections/${Page}/${Size}`, headers);
    return this.http.get<any>(`${this.baseurl}/particulariteTarifAutomobile/collections/0/10000`, headers);
  }

  Colletions(Categorie : any): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/particulariteTarifAutomobile/listeParticularite/${Categorie}`, headers);
  }

  create(data: any) {
    return this.http.post(this.baseurl + "/particulariteTarifAutomobile/create", data, headers);
  }

  update(data: any) {
    return this.http.put(this.baseurl + "/particulariteTarifAutomobile/update", data, headers);
  }

}
