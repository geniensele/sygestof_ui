import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { articles } from 'src/app/entities/articles';
import { client } from 'src/app/entities/client';
import { detailfacture } from 'src/app/entities/detail_facture';
import { facture } from 'src/app/entities/factures';
import { facturmodel } from 'src/app/models/factureModel';
import { ArticlesService } from 'src/app/services/articles.service';
import { ClientService } from 'src/app/services/client.service';
import { FacturesService } from 'src/app/services/factures.service';

@Component({
  selector: 'app-addfacture',
  templateUrl: './addfacture.component.html',
  styleUrls: ['./addfacture.component.scss']
})
export class AddfactureComponent implements OnInit{

  constructor(
    private factureservice: FacturesService,
    public modalRef :DynamicDialogRef,
    private articleservice: ArticlesService,
    private clientservice: ClientService
  ){}

  //facture!: facturmodel
  detFactur: facturmodel[]=[];
  //detfacture: facturmodel[]=[]; confision
  articles: articles[]=[];
  clients : client[]=[];
  qteart: number=1;
  idart: number=0;
  sommes: number=0;

  article: any;
  detfactur!: facturmodel;
  detail: any;

  ngOnInit(): void {
    this.collectArt();
    this.collectClient();
  }

  create(form: NgForm){
    form.value.detail= this.detFactur;
    form.value.sommes = this.sommes

    console.log("Detail envoyer à spring : "+form.value.detail);
    console.log("Sommes envoyer à spring : "+form.value.sommes);
    console.log("Données envoyer à spring : "+form.value);
    this.factureservice.createFact(form.value).subscribe(
      (data)=>{
        console.log(data);
        this.modalRef.close()
      });
      form.reset()
  }

  collectArt(){
    this.articleservice.collectionArticles().subscribe(
      (data)=>{
        this.articles=data
      });
  }

  collectClient(){
    this.clientservice.collectionClient().subscribe(
      (data)=>{
        this.clients=data
      });
  }

ajoutArt() {
    let existingItem = this.detFactur.find(item => item.idart == this.article.idart);

    if (existingItem) {
        existingItem.qte += this.qteart;  // Mise à jour correcte de la quantité
        existingItem.totalvente = existingItem.qte * this.article.prixvente;  // Recalcul correct du total vente
        this.sommes += this.qteart * this.article.prixvente;  // Ajustement de la somme
    } else {
        this.detfactur = new facturmodel();
        this.detfactur.idart = this.article.idart;
        this.detfactur.qte = this.qteart;
        this.detfactur.libart = this.article.libart;
        this.detfactur.prixvente = this.article.prixvente;
        this.detfactur.totalvente = this.article.prixvente * this.qteart;

        this.sommes += this.detfactur.totalvente;

        console.log(this.detfactur);
        this.detFactur.push(this.detfactur);
        console.log("coucou!!");
    }

    this.initialise();
}


  changeQte(event:any){
    this.qteart= Number.parseInt(event.target.value)
  }

  selectArt(event: any){
    this.article= event.value
  }

  deleteRow(arti: any){
    let art= this.detFactur.find(item=> item.idart== arti.idart)

    this.sommes -= art.totalvente
    let index = this.detFactur.indexOf(art)
    this.detFactur.splice(index,1)
  }

  initialise(){
    this.qteart=1;
    this.detfactur= new facturmodel()
  }



}
