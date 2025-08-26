import { Component, OnInit } from '@angular/core';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { authentificat } from 'src/app/entities/authentificat';
import { AuthentificatService } from 'src/app/services/authentificat.service';
import { AddauthentificatComponent } from '../addauthentificat/addauthentificat.component';
import { EditauthentificatComponent } from '../editauthentificat/editauthentificat.component';

@Component({
  selector: 'app-listauthentificat',
  templateUrl: './listauthentificat.component.html',
  styleUrls: ['./listauthentificat.component.scss']
})
export class ListauthentificatComponent implements OnInit{

  constructor(
    private authentifservice: AuthentificatService,
    private dialogservice: DialogService
  ){}

  authentificat: authentificat[]=[]
  modalRef: DynamicDialogRef

  ngOnInit(): void {
    this.collectAuthentif()
  }

  collectAuthentif(){
    this.authentifservice.collectionAuthentificat().subscribe(
      (data)=>{
        this.authentificat= data
      })
  }

  openModal(){
    this.modalRef=this.dialogservice.open(AddauthentificatComponent,{
      width: '500px',
      header: 'Creer authentification'
    })
    this.modalRef.onClose.subscribe(
      ()=>{
        this.collectAuthentif()
      })
  }

  editModal(dataAuth: any){
    this.modalRef=this.dialogservice.open(EditauthentificatComponent,{
      width: '500px',
      header: 'Modification',
      data: {
        dataAuth:dataAuth
      }
    })
  }

}
