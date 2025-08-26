import { Component, OnInit } from '@angular/core';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { categorie } from 'src/app/entities/categorie';
import { CategorieService } from 'src/app/services/categorie.service';
import { AddcategorieComponent } from '../addcategorie/addcategorie.component';
import { EditcategorieComponent } from '../editcategorie/editcategorie.component';

@Component({
  selector: 'app-listcategorie',
  templateUrl: './listcategorie.component.html',
  styleUrls: ['./listcategorie.component.scss']
})
export class ListcategorieComponent implements OnInit{

  constructor(
    private categoriservice: CategorieService,
    private dialogservice : DialogService
  ){}

  categorie:categorie[]=[]
  modalRef!: DynamicDialogRef


  ngOnInit(): void {
    this.collectCategorie()
  }

  collectCategorie(){
    this.categoriservice.collectionCategorie().subscribe(
      (data)=>{
        this.categorie=data
      }
    )
  }

  openModal(){
    this.modalRef= this.dialogservice.open(AddcategorieComponent,{
      header: "Ajouter categorie",
      width : "500px"
      }
    )
    this.modalRef.onClose.subscribe(
      ()=>{
        this.collectCategorie()
      }
    )
  }

  editModal(datacateg: any){
    this.modalRef = this.dialogservice.open(EditcategorieComponent,{
      width: "500px",
      header: "Modifier categorie",
      data: {
        datacateg:datacateg
      }
    })
  }

}
