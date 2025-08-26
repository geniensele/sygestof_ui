import { Component, OnInit } from '@angular/core';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { fournisseur } from 'src/app/entities/fournisseur';
import { FournisseurService } from 'src/app/services/fournisseur.service';
import { AddfournisseurComponent } from '../addfournisseur/addfournisseur.component';
import { EditfournisseurComponent } from '../editfournisseur/editfournisseur.component';

@Component({
  selector: 'app-listfournisseur',
  templateUrl: './listfournisseur.component.html',
  styleUrls: ['./listfournisseur.component.scss']
})

export class ListfournisseurComponent implements OnInit{

  constructor(
    private fournisseurService: FournisseurService,
    private dialogservice : DialogService
  ){}

  fournisseur: fournisseur[]=[];
  modalRef : DynamicDialogRef

  
  ngOnInit(): void {
    this.collectFsseur()
  }

  collectFsseur(){
    this.fournisseurService.collectionFsseur().subscribe(
      (data)=>{
        this.fournisseur=data
      })
  }

  openModal(){
    this.modalRef= this.dialogservice.open(AddfournisseurComponent,{
      width : '500px',
      header : ' Ajouter fournisseur'
    })
    this.modalRef.onClose.subscribe(
      ()=>{
        this.collectFsseur()
      })
  }

  editModal(datafsseur:any){
    this.modalRef= this.dialogservice.open(EditfournisseurComponent,{
      width: "500px",
      header:"Modification",
      data: {
        datafsseur:datafsseur
      }
    })
  }



}
