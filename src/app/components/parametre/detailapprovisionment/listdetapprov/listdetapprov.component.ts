import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { approvismodel } from 'src/app/models/approvmodel';
import { paramodel } from 'src/app/models/paramodel';
import { DetailApprovService } from 'src/app/services/detail-approv.service';
import { EditdetapprovComponent } from '../editdetapprov/editdetapprov.component';
import * as printJS from 'print-js';

@Component({
  selector: 'app-listdetapprov',
  templateUrl: './listdetapprov.component.html',
  styleUrls: ['./listdetapprov.component.scss']
})
export class ListdetapprovComponent implements OnInit,OnChanges{

    constructor(
      public detapprovService: DetailApprovService,
      private dialogservice : DialogService
    ){}
    
  ngOnChanges() {
    this.ngOnInit();
  }
  
    @Input() param!: paramodel;
     detapprov:approvismodel[]=[];
     modalRef!: DynamicDialogRef;
    @Output() parame : EventEmitter<paramodel> = new EventEmitter<paramodel>()
  
    ngOnInit(): void {
      this.collectionDetAp();
    }



    collectionDetAp(){
      this.detapprovService.collectionDetApprov(this.param.idapprov).subscribe(
        (data)=>{
          this.detapprov=data;
      })
    }

    openModal(){
    }

    openModalEdit(datadetapprov: any){
      this.modalRef= this.dialogservice.open(EditdetapprovComponent, {
        header: "Modification",
        width:"500px",
        data : {
          datadetapprov : datadetapprov
        }
      });
      this.modalRef.onClose.subscribe((
        ()=>{
          this.parame.emit();
          this.collectionDetAp();
        }))
    }

    impressApprov(){
      this.detapprovService.impressionDetFactBy(this.param.idapprov).subscribe(
        (data)=>{
          printJS({printable: data.report, type: 'pdf', base64: true, showModal:true});
        })
    }

/*     deleteDet(iddetapprov: any) {

      this.detapprov = this.detapprov.filter(item => item.iddetapprov !== iddetapprov);

      this.detapprovService.deleteDetApprov(iddetapprov).subscribe(
          () => {
              console.log("Détail supprimé avec succès :");
              this.parame.emit();
              this.collectionDetAp(); // Met à jour le tableau
          });
  } */
 
  

  deleteDet(iddetapprov: any) {
    this.detapprov = this.detapprov.filter(item => item.iddetapprov !== iddetapprov);
        this.parame.emit();  // Notifie le parent

    this.detapprovService.deleteDetApprov(iddetapprov).subscribe(() => {
        setTimeout(() => {
            this.parame.emit();  // Réémission pour s’assurer que le parent détecte bien
        }, 100);
        console.log("Détail supprimé avec succès !");
        
console.log("Événement émis vers le parent !");
        this.collectionDetAp(); // Met à jour la liste des articles

    });
}



/* 
    deleteDet(iddetapprov : any){
      this.detapprovService.deleteDetApprov(iddetapprov).subscribe(
        (data)=>{
          console.log(data);
          
        this.collectionDetAp();
        })
    } */

}
