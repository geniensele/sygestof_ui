import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ResultatCertificatModel, ValidationModel, reponseCertificatModel, reponsePaiementModel, transportModel } from '../models/AppModels';

const headers = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  })
};

@Injectable({
  providedIn: 'root'
})

export class SnecaService {

  constructor(private http: HttpClient) { }

  listAssuree(filter: string, etape: number): Observable<any> {
    return this.http.get<any>(`${environment.API_URL}/assurefaculte/assure/${etape}?filter=${filter}`, headers);
  }

  listAssTrans(id_persphysique: number, etape: number): Observable<transportModel[]> {
    return this.http.get<transportModel[]>(`${environment.API_URL}/assurefaculte/encours/${id_persphysique}/${etape}`, headers);
  }

  listBiensAssTrans(id: number, etape: number): Observable<transportModel[]> {
    return this.http.get<transportModel[]>(`${environment.API_URL}/assurefaculte/biensass/${id}/${etape}`, headers);
  }
  listBiensAssFacultes(data: ValidationModel): Observable<any> {
    return this.http.post<any>(`${environment.API_URL}/assurefaculte/listBiensAssFacultes`, data, headers);
  }
  listAssTransports(filter: string, page: number, pageSize: number, etape: number): Observable<any> {
    return this.http.get<any>(`${environment.API_URL}/assurefaculte/collection/${page}/${pageSize}/${etape}?filter=${filter}`, headers);
  }

  listAssCertificatNoGenere(filter: string, page: number, pageSize: number, etape: number): Observable<any> {
    return this.http.get<any>(`${environment.API_URL}/assurefaculte/collectionotcertificat/${page}/${pageSize}/${etape}?filter=${filter}`, headers);
  }

  detailsAssTransport(id: string): Observable<any> {
    return this.http.get<any>(`${environment.API_URL}/assurefaculte/detail/${id}`, headers);
  }

  addAssTransport(value: any): Observable<any> {
    return this.http.post<any>(`${environment.API_URL}/transport/create`, value, headers);
  }

  editAssTransport(value: any): Observable<any> {
    console.log(value);
    return this.http.put<any>(`${environment.API_URL}/assurefaculte/update`, value, headers);
  }

  validCotationAssTransport(value: any): Observable<any> {
    return this.http.post<any>(`${environment.API_URL}/transport/validationCotation`, value, headers);
  }

  validAssTransport(value: any): Observable<any> {
    return this.http.post<any>(`${environment.API_URL}/transport/validation`, value, headers);
  }

  tarifAssTransport(value: any): Observable<any> {
    return this.http.post<any>(`${environment.API_URL}/assurefaculte/tarification`, value);
  }

  exportFiles(etape: any, etapeSuivant: any): Observable<any> {
    return this.http.get(`${environment.API_URL}/transport/export/${etape}/${etapeSuivant}`, { observe: 'response', responseType: 'blob' });
  }

  envoieMail(id: any): Observable<any> {
    return this.http.get(`${environment.API_URL}/assurefaculte/envoieMail/${id}`, headers);
  }

  getReport(id: string): Observable<any> {
    return this.http.get<any>(`${environment.API_URL}/assurefaculte/getReport/${id}`, headers);
  }

  getReportBien(id: number): Observable<any> {
    return this.http.get<any>(`${environment.API_URL}/assurefaculte/getReportBien/${id}`, headers);
  }
  //
  //-------------------------------------------------------------
  paiementAss(value: any): Observable<reponsePaiementModel> {
    return this.http.post<reponsePaiementModel>(`${environment.API_URL}/assurefaculte/paiement`, value, headers);
  }
  paiementQuittanceAss(value: any): Observable<reponsePaiementModel> {
    return this.http.post<reponsePaiementModel>(`${environment.API_URL}/assurefaculte/paiementfile`, value, headers);
  }
  getQuittanceAss(id: number): Observable<any> {
    return this.http.get<any>(`${environment.API_URL}/assurefaculte/getpaiementfile/${id}`, headers);
  }
  checkPaiementAss(orderNumber: string): Observable<reponsePaiementModel> {
    return this.http.get<reponsePaiementModel>(`${environment.API_URL}/assurefaculte/checkpaiement/${orderNumber}`, headers);
  }
  paiementCardAss(value: any): Observable<reponsePaiementModel> {
    return this.http.post<reponsePaiementModel>(`${environment.API_URL}/assurefaculte/paiementcard`, value, headers);
  }

  // Certificat
  //-------------------------------------------------------------
  demandeCertifat(value: any): Observable<ResultatCertificatModel> {
    return this.http.post<ResultatCertificatModel>(`${environment.API_URL}/assurefaculte/demandecertif`, value, headers);
  }
  avenantAssTransport(value: any): Observable<any> {
    return this.http.post<any>(`${environment.API_URL}/assurefaculte/avenant`, value, headers);
  }
  checkDemandeCertifat(value: any): Observable<any> {
    return this.http.post<ResultatCertificatModel>(`${environment.API_URL}/assurefaculte/checkcertificat`, value, headers);
  }
  //
  //-------------------------------------------------------------
  listAssureeEnCours(filter: string, etape: number): Observable<any> {
    return this.http.get<any>(`${environment.API_URL}/assurefaculte/assure/${etape}?filter=${filter}`, headers);
  }
  listBiensAssEnCours(id_persphysique: number, etape: number): Observable<any> {
    return this.http.get<transportModel[]>(`${environment.API_URL}/assurefaculte/biensassure/${id_persphysique}/${etape}`, headers);
  }
  /*listAssFaculteEnCours(id_persphysique: number, etape: number): Observable<transportModel[]> {
    return this.http.get<transportModel[]>(`${environment.API_URL}/assurefaculte/encours/${id_persphysique}/${etape}`, headers);
  }*/
  addAssFaculte(value: any): Observable<transportModel[]> {
    return this.http.post<any>(`${environment.API_URL}/assurefaculte/create`, value, headers);
  }
  exportFileAss(expo: any): Observable<any> {
    return this.http.post(`${environment.API_URL}/assurefaculte/exportfileAss`, expo, { observe: 'response', responseType: 'blob' });
  }
}
