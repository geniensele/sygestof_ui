import { Component, OnInit } from '@angular/core';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { categorie } from 'src/app/entities/categorie';
import { CategorieService } from 'src/app/services/categorie.service';

@Component({
  selector: 'app-editcategorie',
  templateUrl: './editcategorie.component.html',
  styleUrls: ['./editcategorie.component.scss']
})
export class EditcategorieComponent implements OnInit{

  constructor(
    private categorieservice: CategorieService,
    public modalRef: DynamicDialogRef,
    private dialogconfig: DynamicDialogConfig
  ){}

  categorie!: categorie

  ngOnInit(): void {
    this.categorie = this.dialogconfig.data.datacateg
  }

  edit(){
    this.categorieservice.createCategorie(this.categorie).subscribe(
      (data)=>{
        this.modalRef.close(data)
      }
    )
  }

  annulEdit(){
    this.modalRef.close()
  }



}
