import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { authentificat } from 'src/app/entities/authentificat';
import { AuthentificatService } from 'src/app/services/authentificat.service';

@Component({
  selector: 'app-addauthentificat',
  templateUrl: './addauthentificat.component.html',
  styleUrls: ['./addauthentificat.component.scss']
})
export class AddauthentificatComponent implements OnInit{

  constructor(
    private authenticservice: AuthentificatService,
    public modalRef : DynamicDialogRef
  ){}

  auth!:authentificat

  ngOnInit(): void {
  }

  create(form: NgForm){
    this.auth= form.value
    this.authenticservice.createAuthentficat(this.auth).subscribe(
      (data)=>{
        this.modalRef.close(data)
      })
      form.reset()
  }

}
