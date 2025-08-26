import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { utilisateur } from 'src/app/entities/utilisateur';
import { UtilisateurService } from 'src/app/services/utilisateur.service';

@Component({
  selector: 'app-addutilisateur',
  templateUrl: './addutilisateur.component.html',
  styleUrls: ['./addutilisateur.component.scss']
})
export class AddutilisateurComponent implements OnInit{

  constructor(
    private utilisatservice : UtilisateurService,
    public modalRef: DynamicDialogRef,

  ){}

  utilisateur!:utilisateur

  ngOnInit(): void {
  }

  create(form: NgForm){
    this.utilisateur= form.value
    this.utilisatservice.insertUtil(this.utilisateur).subscribe(
      ()=>{
        this.modalRef.close()
      })
      form.reset()
  }

}
