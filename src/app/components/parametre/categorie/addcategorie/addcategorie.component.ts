import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { categorie } from 'src/app/entities/categorie';
import { CategorieService } from 'src/app/services/categorie.service';

@Component({
  selector: 'app-addcategorie',
  templateUrl: './addcategorie.component.html',
  styleUrls: ['./addcategorie.component.scss']
})
export class AddcategorieComponent implements OnInit{

  constructor(
    private categoriservice: CategorieService,
    public modalRef: DynamicDialogRef
  ){}

  categorie!: categorie


  ngOnInit(): void {
  }


  create(form: NgForm){
    this.categorie= form.value
    this.categoriservice.createCategorie(this.categorie).subscribe(
      (data)=>{
        this.modalRef.close(data)
      }     
    )
    form.reset()
  }

}
