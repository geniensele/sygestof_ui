import { Component, OnInit } from '@angular/core';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { detailapprov } from 'src/app/entities/detailapprov';
import { approvismodel } from 'src/app/models/approvmodel';
import { DetailApprovService } from 'src/app/services/detail-approv.service';

@Component({
  selector: 'app-editdetapprov',
  templateUrl: './editdetapprov.component.html',
  styleUrls: ['./editdetapprov.component.scss']
})
export class EditdetapprovComponent implements OnInit{

    constructor(
      private detapprovService: DetailApprovService,
      public modalRef : DynamicDialogRef,
      public dialogconfig : DynamicDialogConfig
    ){}
    
    //detapprov!: approvismodel
    detapprov!:detailapprov
  
    ngOnInit(): void {
      console.log("je suis Detail: "+ this.detapprov);
      
      this.detapprov= this.dialogconfig.data.datadetapprov
    }

    edit(){
      this.detapprovService.updateDetApprov(this.detapprov).subscribe(
        (data)=>{
          console.log("Modification réussie :", data)
          this.modalRef.close(data)
        })
    }

    annulEdit(){
      this.modalRef.close()
    }

}
