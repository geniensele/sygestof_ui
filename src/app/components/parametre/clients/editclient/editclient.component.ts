import { Component, OnInit } from '@angular/core';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { client } from 'src/app/entities/client';
import { ClientService } from 'src/app/services/client.service';

@Component({
  selector: 'app-editclient',
  templateUrl: './editclient.component.html',
  styleUrls: ['./editclient.component.scss']
})
export class EditclientComponent implements OnInit{

  constructor(
    private clientservice : ClientService,
    public modalRef: DynamicDialogRef,
    public dialogconfig: DynamicDialogConfig
  ){}

  clients!: client

  ngOnInit(): void {
    console.log("je suis Client"+this.clients);
    
    this.clients= this.dialogconfig.data.dataclient
  }

  edit(){
    this.clientservice.updateClient(this.clients).subscribe(
      (data)=>{
        this.modalRef.close(data)
      });
  }

  annulEdit(){
    this.modalRef.close()
  }

}
