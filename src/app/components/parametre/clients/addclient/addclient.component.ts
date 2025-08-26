import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { client } from 'src/app/entities/client';
import { ClientService } from 'src/app/services/client.service';

@Component({
  selector: 'app-addclient',
  templateUrl: './addclient.component.html',
  styleUrls: ['./addclient.component.scss']
})
export class AddclientComponent implements OnInit{

  constructor(
    private clientservice : ClientService,
    public modalRef : DynamicDialogRef
  ){}

  clients !: client

  ngOnInit(): void {
  }

  create(form : NgForm){
    this.clients= form.value
    this.clientservice.createClient(this.clients).subscribe(
      ()=>{
        this.modalRef.close()
      });
      form.reset()
  }

}
