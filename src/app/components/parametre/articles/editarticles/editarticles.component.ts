import { Component, OnInit } from '@angular/core';
import { DialogService, DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { articles } from 'src/app/entities/articles';
import { ArticlesService } from 'src/app/services/articles.service';

@Component({
  selector: 'app-editarticles',
  templateUrl: './editarticles.component.html',
  styleUrls: ['./editarticles.component.scss']
})
export class EditarticlesComponent implements OnInit{

    constructor(
      private articleservice:ArticlesService,
      public modalRef: DynamicDialogRef,
      private dialogconfig: DynamicDialogConfig
    ){}
  
    article!:articles
  
    
    ngOnInit(): void {
      this.article= this.dialogconfig.data.datarticle
    }

    edit(){
      this.articleservice.updateArticle(this.article).subscribe(
        (data)=>{
          this.modalRef.close(data)
        });
    }

    annulEdit(){
      this.modalRef.close();
    }
}
