import { Component, OnInit } from '@angular/core';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { utilisateur } from 'src/app/entities/utilisateur';
import { UtilisateurService } from 'src/app/services/utilisateur.service';
import { AddutilisateurComponent } from '../addutilisateur/addutilisateur.component';
import { EditutilisateurComponent } from '../editutilisateur/editutilisateur.component';

@Component({
  selector: 'app-listutilisateur',
  templateUrl: './listutilisateur.component.html',
  styleUrls: ['./listutilisateur.component.scss']
})
export class ListutilisateurComponent implements OnInit{

  constructor(
    private utilisatservice: UtilisateurService,
    private dialogservice : DialogService
  ){}

  modalRef: DynamicDialogRef
  utilisateur: utilisateur[]=[]

  ngOnInit(): void {
    this.collectUtilisat()
  }

  collectUtilisat(){
    this.utilisatservice.collectionUtil().subscribe(
      (data)=>{
        this.utilisateur=data
      })
  }

  openModal(){
    this.modalRef= this.dialogservice.open(AddutilisateurComponent,{
      width: '500px',
      header: 'Creer Utilisateur'
    })
    this.modalRef.onClose.subscribe(
      ()=>{
        this.collectUtilisat()
      })
  }

  editModal(datautilsat: any){
    this.modalRef= this.dialogservice.open(EditutilisateurComponent,{
      width: '500px',
      header: 'Modifier utilisateur',
      data: {
        datautilsat:datautilsat
      }
    })
  }

  changStatut(utilisateur:any){
    this.utilisatservice.changeStatut(utilisateur.statut).subscribe(
      (data)=>{
        utilisateur.statut = data.statut
    })
        console.log(utilisateur);
  }





}
