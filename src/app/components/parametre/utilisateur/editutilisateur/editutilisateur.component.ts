import { Component, OnInit } from '@angular/core';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { utilisateur } from 'src/app/entities/utilisateur';
import { UtilisateurService } from 'src/app/services/utilisateur.service';

@Component({
  selector: 'app-editutilisateur',
  templateUrl: './editutilisateur.component.html',
  styleUrls: ['./editutilisateur.component.scss']
})
export class EditutilisateurComponent implements OnInit{

  constructor(
    private utilisatservice: UtilisateurService,
    public modalRef: DynamicDialogRef,
    public dialogconfig : DynamicDialogConfig
  ){}

  utilisateur!: utilisateur

  ngOnInit(): void {
    this.utilisateur= this.dialogconfig.data.datautilsat
  }

  edit(){
    this.utilisatservice.updateUtil(this.utilisateur).subscribe(
      (data)=>{
        this.modalRef.close(data)
      })
  }
  annulEdit(){
    this.modalRef.close()
  }

}
