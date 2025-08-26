import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ConfigSnecaService {

  constructor(
    private http: HttpClient
  ) { }

  getJson() {
    return this.http.get("/assets/config-sneca.json");
  }

}
