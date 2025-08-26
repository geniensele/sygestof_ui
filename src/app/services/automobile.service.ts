import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

const headers = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  })
};

@Injectable({
  providedIn: 'root'
})
export class AutomobileService {

  constructor(private http: HttpClient) { }

  // Certificat
  //-------
  avenantAssAuto(value: any): Observable<any> {
    return this.http.post<any>(`${environment.API_URL}/assureAutomobile/avenant`, value, headers);
  }
  //
  //-
  getQuittanceAss(id: number): Observable<any> {
    return this.http.get<any>(`${environment.API_URL}/assureAutomobile/getpaiementfile/${id}`, headers);
  }
  //
  //-------------------------------------------------------------
  listAssureeEnCours(filter: string, etape: number): Observable<any> {
    return this.http.get<any>(`${environment.API_URL}/assureAutomobile/assure/${etape}?filter=${filter}`, headers);
  }
  listBiensAssEnCours(id_persphysique: number, etape: number): Observable<any> {
    return this.http.get<any>(`${environment.API_URL}/assureAutomobile/biensassure/${id_persphysique}/${etape}`, headers);
  }
  //
  //-------------------------------------------------------------
  addAssAutomobile(value: any): Observable<any> {
    return this.http.post<any>(`${environment.API_URL}/assureAutomobile/create`, value, headers);
  }
  editAssAutomobile(value: any): Observable<any> {
    return this.http.put<any>(`${environment.API_URL}/assureAutomobile/update`, value, headers);
  }
  // Tarifications
  //-------------------------------------------------------------
  tarifAssAutomobile(value: any): Observable<any> {
    return this.http.post<any>(`${environment.API_URL}/tarifAutomobile/tarification`, value);
  }
  // Reporting
  //-------------------------------------------------------------
  getReport(id: string): Observable<any> {
    return this.http.get<any>(`${environment.API_URL}/assureAutomobile/getReport/${id}`, headers);
  }
  getReportBien(id: number): Observable<any> {
    return this.http.get<any>(`${environment.API_URL}/assureAutomobile/getReportBien/${id}`, headers);
  }

  envoieMail(id: any): Observable<any> {
    return this.http.get(`${environment.API_URL}/assureAutomobile/envoieMail/${id}`, headers);
  }
}
