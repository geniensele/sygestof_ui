import { Component, OnInit } from '@angular/core';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { authentificat } from 'src/app/entities/authentificat';
import { AuthentificatService } from 'src/app/services/authentificat.service';

@Component({
  selector: 'app-editauthentificat',
  templateUrl: './editauthentificat.component.html',
  styleUrls: ['./editauthentificat.component.scss']
})
export class EditauthentificatComponent implements OnInit{

  constructor(
    private authenticservice: AuthentificatService,
    public modalRef : DynamicDialogRef,
    public dialogconfig : DynamicDialogConfig
  ){}

  auth!:authentificat

  ngOnInit(): void {
    this.auth= this.dialogconfig.data.dataAuth
  }

  edit(){
    this.authenticservice.updateAuthentificat(this.auth).subscribe(
      (data)=>{
        this.modalRef.close(data)
      })
  }
  
  annulEdit(){
    this.modalRef.close()
  }


}
