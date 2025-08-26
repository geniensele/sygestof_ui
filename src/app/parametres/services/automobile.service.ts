import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ResultatCertificatModel, ValidationModel, reponsePaiementModel } from '../models/AppModels';
import { AutomobileModel } from '../models/AutomobileModel';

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
  //-------------------------------------------------------------
  demandeCertifat(value: any): Observable<ResultatCertificatModel> {
    return this.http.post<ResultatCertificatModel>(`${environment.API_URL}/assureAutomobile/demandecertif`, value, headers);
  }
  avenantAssAuto(value: any): Observable<any> {
    return this.http.post<any>(`${environment.API_URL}/assureAutomobile/avenant`, value, headers);
  }
  checkDemandeCertifat(value: any): Observable<any> {
    return this.http.post<ResultatCertificatModel>(`${environment.API_URL}/assureAutomobile/checkcertificat`, value, headers);
  }
  //
  //-------------------------------------------------------------
  paiementAss(value: any): Observable<reponsePaiementModel> {
    return this.http.post<reponsePaiementModel>(`${environment.API_URL}/assureAutomobile/paiement`, value, headers);
  }
  paiementQuittanceAss(value: any): Observable<reponsePaiementModel> {
    return this.http.post<reponsePaiementModel>(`${environment.API_URL}/assureAutomobile/paiementfile`, value, headers);
  }
  getQuittanceAss(id: number): Observable<any> {
    return this.http.get<any>(`${environment.API_URL}/assureAutomobile/getpaiementfile/${id}`, headers);
  }
  checkPaiementAss(orderNumber: string): Observable<reponsePaiementModel> {
    return this.http.get<reponsePaiementModel>(`${environment.API_URL}/assureAutomobile/checkpaiement/${orderNumber}`, headers);
  }
  paiementCardAss(value: any): Observable<reponsePaiementModel> {
    return this.http.post<reponsePaiementModel>(`${environment.API_URL}/assurefaculte/paiementcard`, value, headers);
  }
  //
  //-------------------------------------------------------------
  listAssureeEnCours(filter: string, etape: number): Observable<any> {
    return this.http.get<any>(`${environment.API_URL}/assureAutomobile/assure/${etape}?filter=${filter}`, headers);
  }
  listBiensAssEnCours(id_persphysique: number, etape: number): Observable<any> {
    return this.http.get<any>(`${environment.API_URL}/assureAutomobile/biensassure/${id_persphysique}/${etape}`, headers);
  }
  listBiensAssAutomobile(data: ValidationModel): Observable<any> {
    return this.http.post<AutomobileModel[]>(`${environment.API_URL}/assureAutomobile/listBiensAssAutomobiles`, data, headers);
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
}
