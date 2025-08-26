import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { articles } from 'src/app/entities/articles';
import { ArticlesService } from 'src/app/services/articles.service';

@Component({
  selector: 'app-addarticles',
  templateUrl: './addarticles.component.html',
  styleUrls: ['./addarticles.component.scss']
})
export class AddarticlesComponent implements OnInit{

  constructor(
    private articleservice:ArticlesService,
    public modalRef: DynamicDialogRef,
    private dialogconfig : DynamicDialogConfig
  ){}

  articles!:articles
  idcat: number =0

  
  ngOnInit(): void {
    this.idcat= this.dialogconfig.data.idcat
  }

  create(form: NgForm){

    this.articles = form.value
    this.articles.idcat = this.idcat
    
    this.articleservice.createArticle(this.articles).subscribe(
      (data)=>{
        console.log(articles);
        this.modalRef.close(data)
      }
    )
    form.reset();
  }

}
