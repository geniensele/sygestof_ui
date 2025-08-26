import { Component, OnInit } from '@angular/core';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { client } from 'src/app/entities/client';
import { ClientService } from 'src/app/services/client.service';
import { AddclientComponent } from '../addclient/addclient.component';
import { EditclientComponent } from '../editclient/editclient.component';

@Component({
  selector: 'app-listclient',
  templateUrl: './listclient.component.html',
  styleUrls: ['./listclient.component.scss']
})
export class ListclientComponent implements OnInit{

  constructor(
    private clientservice : ClientService,
    private dialogservice : DialogService
  ){}

  clients : client[]=[];
  modalRef : DynamicDialogRef;


  ngOnInit(): void {
    this.collectClient();
  }

  collectClient(){
    this.clientservice.collectionClient().subscribe(
      (data)=>{
        this.clients=data
      });
  }

  openModal(){
    this.modalRef= this.dialogservice.open(AddclientComponent,{
      width : "500px",
      header :"Ajouter Client"
    });
    this.modalRef.onClose.subscribe(
      ()=>{
        this.collectClient();
      });
  }

  editModal(dataclient: any){
    this.modalRef= this.dialogservice.open(EditclientComponent, {
      width: "500px",
      header: "Modification Client",
      data: {
        dataclient:dataclient
      }
    });
  }

}
