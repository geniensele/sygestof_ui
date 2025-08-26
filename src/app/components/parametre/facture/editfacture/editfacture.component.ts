import { Component, OnInit } from '@angular/core';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { facture } from 'src/app/entities/factures';
import { FacturesService } from 'src/app/services/factures.service';

@Component({
  selector: 'app-editfacture',
  templateUrl: './editfacture.component.html',
  styleUrls: ['./editfacture.component.scss']
})
export class EditfactureComponent implements OnInit{

  constructor(
    private facturservice: FacturesService,
    public modalRef : DynamicDialogRef,
    public dialogconfig: DynamicDialogConfig
  ){}

  facture!: facture

  ngOnInit(): void {
    this.facture= this.dialogconfig.data.datafactur
  }

  edit(){
    this.facturservice.updateFacture(this.facture).subscribe(
      (data)=>{
        this.modalRef.close(data)
      });
  }
   annulEdit(){
    this.modalRef.close()
   }

}
