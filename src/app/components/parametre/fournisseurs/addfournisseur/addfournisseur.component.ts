import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { fournisseur } from 'src/app/entities/fournisseur';
import { FournisseurService } from 'src/app/services/fournisseur.service';

@Component({
  selector: 'app-addfournisseur',
  templateUrl: './addfournisseur.component.html',
  styleUrls: ['./addfournisseur.component.scss']
})
export class AddfournisseurComponent implements OnInit{

  constructor(
    private fsseurService : FournisseurService,
    public modalRef : DynamicDialogRef,
    public dialogservice : DialogService
  ){}

  fournisseur!:fournisseur

  ngOnInit(): void {
  }


  create(form : NgForm){
    this.fournisseur= form.value
    this.fsseurService.createFsseur(this.fournisseur).subscribe(
      ()=>{
        this.modalRef.close()
      })
    form.reset()
  }

}
