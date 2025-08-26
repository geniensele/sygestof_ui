import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from "src/environments/environment";

const headers = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  })
};

@Injectable({
  providedIn: 'root'
})
export class StatistiqueService {

  constructor(private http: HttpClient) { }

  baseurl: string = environment.API_URL;

  listeagence(dte1: string, dte2: string): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/statistique/listeagence/${dte1}/${dte2}`, headers);
  }

  statisModepaiement(dte1: string, dte2: string): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/statistique/statisModepaiement/${dte1}/${dte2}`, headers);
  }

  listProvince(dte1: string, dte2: string): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/statistique/listProvince/${dte1}/${dte2}`, headers);
  }

  situationProvinciale(dte1: string, dte2: string): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/statistique/situationProvinciale/${dte1}/${dte2}`, headers);
  }

  listAgenceModepaiement(dte1: string, dte2: string, codeprovince: string): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/statistique/listAgenceModepaiement/${dte1}/${dte2}/${codeprovince}`, headers);
  }

  listAgencpareModedepaiement(dte1: string, dte2: string, codeprovince: string): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/statistique/listAgencpareModedepaiement/${dte1}/${dte2}/${codeprovince}`, headers);
  }

  listSouscripteurs(dte1: string, dte2: string, codeprovince: string, idagence: number): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/statistique/listSouscripteurs/${dte1}/${dte2}/${codeprovince}/${idagence}`, headers);
  }

  listCertificat(dte1: string, dte2: string, codeprovince: string, idagence: number): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/statistique/listCertificat/${dte1}/${dte2}/${codeprovince}/${idagence}`, headers);
  }

  // arca**************************************

  listeagencearca(dte1: string, dte2: string): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/statistique/listeAgencearca/${dte1}/${dte2}`, headers);
  }

  listProvincearca(dte1: string, dte2: string): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/statistique/listProvincearca/${dte1}/${dte2}`, headers);
  }

  listAgenceModepaiementarca(dte1: string, dte2: string, codeprovince: string): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/statistique/listAgenceModepaiementarca/${dte1}/${dte2}/${codeprovince}`, headers);
  }

  listSouscripteursarca(dte1: string, dte2: string, codeprovince: string, idagence: number): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/statistique/listSouscripteursarca/${dte1}/${dte2}/${codeprovince}/${idagence}`, headers);
  }

  listCertificatarca(dte1: string, dte2: string, codeprovince: string, idagence: number, idsouscrip: number): Observable<any> {
    return this.http.get<any>(`${this.baseurl}/statistique/listCertificatarca/${dte1}/${dte2}/${codeprovince}/${idagence}/${idsouscrip}`, headers);
  }

}
