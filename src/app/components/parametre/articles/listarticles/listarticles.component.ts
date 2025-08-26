import { Component, OnInit } from '@angular/core';
import { articles } from 'src/app/entities/articles';
import { ArticlesService } from 'src/app/services/articles.service';
import { AddarticlesComponent } from '../addarticles/addarticles.component';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { EditarticlesComponent } from '../editarticles/editarticles.component';
import { categorie } from 'src/app/entities/categorie';
import { CategorieService } from 'src/app/services/categorie.service';
import { MessageService } from 'primeng/api';
import { articlemodel } from 'src/app/models/articlemodel';

@Component({
  selector: 'app-listarticles',
  templateUrl: './listarticles.component.html',
  styleUrls: ['./listarticles.component.scss']
})
export class ListarticlesComponent implements OnInit{

    constructor(
      private articleservice:ArticlesService,
      private dialogservice :DialogService,
      private categoriservice: CategorieService,
      private messageservice : MessageService
    ){}
  
    articles:articles[]=[]
    categorie: categorie[]=[]
    articlemod: articlemodel[]=[]
    modalRef !: DynamicDialogRef
    idcat : number=0
  
    
    ngOnInit(): void {
      //this.collecteArticle()
      this.collectCategori()
    }

    openModal(){
      if(this.idcat==0 || this.idcat==null){
        this.messageservice.add({severity : 'error', summary : 'Rejet', detail : 'Veillez selectionner categorie', life : 3000})
      }
      else{
        this.modalRef= this.dialogservice.open(AddarticlesComponent,{
          width: "500px",
          header: "Ajouter article",
          data:{
            idcat :this.idcat
          }
        });
        this.modalRef.onClose.subscribe(
          ()=>{
            this.articleservice.collectionArticles().subscribe(
              (data)=>{
                this.articles= data.filter(articles=>articles.idcat== this.idcat)
              })
            })
          }
        }

     collecteArticle(){
      this.articleservice.collectionArticles().subscribe(
        (data)=>{
          this.articles = data
        }
      )
    } 

/*     collecteArtbyCat(){
      this.articleservice.collectionArtbyCat().subscribe(
        (data)=>{
          this.articles = data
        }
      )
    }  */


    editModal(datarticle:any){
      this.modalRef= this.dialogservice.open(EditarticlesComponent,{
        header: "Modifier article",
        width: "500px",
        data: {
          datarticle:datarticle
        }
      })
    }

    collectCategori(){
      this.categoriservice.collectionCategorie().subscribe(
        (data)=>{
          this.categorie=data
        }
      )
    }

    onfiltredata(cdcat:any){
      console.log(cdcat);
      
      this.articles = this.articles.filter(articles => articles.idcat==cdcat);
      if(this.articles.length==0){
        this.articleservice.collectionArticles().subscribe(
          (data)=>{
            this.articles= data.filter(articles => articles.idcat==cdcat);
          }
        )
      }
    }



}
