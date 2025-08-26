import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { articles } from 'src/app/entities/articles';
import { fournisseur } from 'src/app/entities/fournisseur';
import { approvismodel } from 'src/app/models/approvmodel';
import { ApprovisionementService } from 'src/app/services/approvisionement.service';
import { ArticlesService } from 'src/app/services/articles.service';
import { DetailApprovService } from 'src/app/services/detail-approv.service';
import { FournisseurService } from 'src/app/services/fournisseur.service';

@Component({
  selector: 'app-addapprovision',
  templateUrl: './addapprovision.component.html',
  styleUrls: ['./addapprovision.component.scss']
})
export class AddapprovisionComponent implements OnInit{

  constructor(
    private fsseurService: FournisseurService,
    private approvisService: ApprovisionementService,
    private articleservice : ArticlesService,
    public dialogconfig : DynamicDialogConfig,
    public modalRef : DynamicDialogRef,
    public detapprovService : DetailApprovService
  ){}

  approvis:approvismodel[] = [];
  detailapprovis: approvismodel[]=[];
  articles: articles[]=[];
  fsseurs: fournisseur[]=[];
  idart: number=0;
  qteart: number= 1;
  sommes : number= 0;

  //param!: paramodel;
  
  detApprov!:approvismodel;
  article:any;


  ngOnInit(): void {
    this.collectArticle();
    this.collectfsseur();
  }


  create(form : NgForm){
    form.value.detail = this.detailapprovis;
    form.value.sommes = this.sommes;
    
    console.log(form.value);
    this.approvisService.createApprov(form.value).subscribe(
      (data)=>{
        console.log(data);
        this.modalRef.close() 
      }); 
      form.reset() 
    }

    ajoutArt(){
      
   console.log("Bonjour");
if(this.detailapprovis.find(
  item=>item.idart== this.article.idart
)){
  this.detailapprovis.find(
    item=>item.idart== this.article.idart
  ).qteart += this.qteart;

  this.detailapprovis.find(
    item=>item.idart== this.article.idart
  ).totalachat+= this.qteart * this.article.prixachat;
  
  this.sommes += this.qteart * this.article.prixachat;
  this.reinitialise();

}else{
  this.detApprov= new approvismodel();
      
  this.detApprov.idart= this.article.idart;
  this.detApprov.libart= this.article.libart;
  this.detApprov.qteart= this.qteart;
  this.detApprov.prixachat= this.article.prixachat;
  this.detApprov.totalachat= this.qteart * this.article.prixachat;

  this.sommes += this.detApprov.totalachat;
  
  console.log(this.detApprov);
  this.detailapprovis.push(this.detApprov);
  
  console.log("Au revoir!!");
  this.reinitialise();
}     
   console.log(this.detailapprovis);
      
}

reinitialise(){
  this.qteart=1;
  this.detApprov= new approvismodel();
  //his.article= new articles();
}

    selectArt(event: any){
      //console.log(event.value);
      
      this.article = event.value;
    }

    changeQte(event: any){
       //console.log(event.target.value);
     this.qteart= Number.parseInt(event.target.value) ;
    }

    collectArticle(){
      this.articleservice.collectionArticles().subscribe(
        (data)=>{
          this.articles=data
        })
      }

    collectfsseur(){
      this.fsseurService.collectionFsseur().subscribe(
        (data)=>{
          this.fsseurs=data
        })
    }

    collectionapprov(){
      this.approvisService.collectionApprov().subscribe(
        (data)=>{
          this.approvis=data
        })
    }

/*     deleteRow(arti:any){
      let art = this.approvis.find(
        item=>item.idart== arti.idart
      );

      this.sommes -= art.totalachat;
      let index = this.approvis.indexOf(arti);
      this.approvis.splice(index,1);

    } */

    deleteRow(arti: any) {
      let art = this.detailapprovis.find(item => item.idart == arti.idart);
    console.log(art);
    
        this.sommes -= art.totalachat; // Supprimer le montant de l'article
        let index = this.detailapprovis.indexOf(art); // Obtenir l'index de l'article
        this.detailapprovis.splice(index, 1); // Supprimer l'article
        console.log(`Article supprimé :`, art);
  
    }  
    


}
