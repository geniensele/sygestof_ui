import { Component, OnInit } from '@angular/core';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { fournisseur } from 'src/app/entities/fournisseur';
import { FournisseurService } from 'src/app/services/fournisseur.service';

@Component({
  selector: 'app-editfournisseur',
  templateUrl: './editfournisseur.component.html',
  styleUrls: ['./editfournisseur.component.scss']
})
export class EditfournisseurComponent implements OnInit{

  constructor(
    private fournisseurservice: FournisseurService,
    private modalRef: DynamicDialogRef,
    public dialogconfig : DynamicDialogConfig
  ){}

  fournisseur!:fournisseur

  ngOnInit(): void {
    this.fournisseur= this.dialogconfig.data.datafsseur
  }

  edit(){
    this.fournisseurservice.updateFsseur(this.fournisseur).subscribe(
      (data)=>{
        this.modalRef.close(data)
      }
    )
  }

  annulEdit(){
    this.modalRef.close()
  }

}
