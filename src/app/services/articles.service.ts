import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

const head={
  headers : new HttpHeaders({
    'content-type': 'application/json'
  })
}

@Injectable({
  providedIn: 'root'
})
export class ArticlesService {

  constructor(private http : HttpClient) { }

  url : String= "http://localhost:8050/article"


  collectionArticles(): Observable<any>{
    return this.http.get(this.url+`/read`,head)
  }

  collectionArtbyCat(idcat: any): Observable<any>{
    return this.http.get(this.url+`/readarticat/${idcat}`,head)
  }

  createArticle(article:any){
    return this.http.post(this.url+`/create`,article)
  }

  updateArticle(article:any){
    return this.http.put(this.url+`/update`,article,head)
  }

  deleteArticle(idart:any){
    return this.http.get(this.url+`/delete/${idart}`,head)
  }


}
