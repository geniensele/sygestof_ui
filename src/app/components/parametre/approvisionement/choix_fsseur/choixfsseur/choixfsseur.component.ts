import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { fournisseur } from 'src/app/entities/fournisseur';
import { paramodel } from 'src/app/models/paramodel';
import { FournisseurService } from 'src/app/services/fournisseur.service';
import { AddapprovisionComponent } from '../../addapprovision/addapprovision.component';

@Component({
  selector: 'app-choixfsseur',
  templateUrl: './choixfsseur.component.html',
  styleUrls: ['./choixfsseur.component.scss']
})
export class ChoixfsseurComponent implements OnInit{

  constructor(
    private fsseurservice : FournisseurService,
    private dialogservice : DialogService
  ){}

  fsseurs: fournisseur[]=[]
  modalRef : DynamicDialogRef
  modalRef2 : DynamicDialogRef
  @Output() param : paramodel = new paramodel()

  detailparam(choixfsseur : fournisseur){
    this.param= new paramodel();
    this.param.idfsseur= choixfsseur.idfsseur
    this.param.nomfsseur= choixfsseur.nomfsseur
  } 

  ngOnInit(): void {
    //this.selecFsseur()
  }

/*   selecFsseur(){
    this.fsseurservice.collectionFsseur().subscribe(
      (data)=>{
        this.fsseurs=data
        //this.param.emit()
      })
  } */

  approvis(){
    this.modalRef2= this.dialogservice.open(AddapprovisionComponent,{
      width : '500px',
      header: 'Selectionner Articles'
    })
    this.modalRef2.onClose.subscribe(
      ()=>{
      })
  }


  collectApprov(){

  }

}
