import { Component, OnInit } from '@angular/core';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { approvisionement } from 'src/app/entities/approvisionement';
import { fournisseur } from 'src/app/entities/fournisseur';
import { approvismodel } from 'src/app/models/approvmodel';
import { ApprovisionementService } from 'src/app/services/approvisionement.service';
import { FournisseurService } from 'src/app/services/fournisseur.service';

@Component({
  selector: 'app-editapprovision',
  templateUrl: './editapprovision.component.html',
  styleUrls: ['./editapprovision.component.scss']
})
export class EditapprovisionComponent implements OnInit{

  constructor(
    private approvisService: ApprovisionementService,
    public dialogconfig: DynamicDialogConfig,
    public modalRef : DynamicDialogRef,
    private fsseurService: FournisseurService,
  ){}

  approvis!:approvismodel;
  fsseurs: fournisseur[]=[];

  ngOnInit(): void {
    this.approvis = this.dialogconfig.data.datapprov;
    console.log("Données reçues :", this.approvis);
    this.collectionFsseur();
  }

  collectionFsseur(){
    this.fsseurService.collectionFsseur().subscribe(
      (data)=>{
        this.fsseurs= data;
      }
    )
  }

  onFournisseurChange(event: any) {
    console.log('Fournisseur sélectionné :', event.value);
    const fournisseurSelectionne = this.fsseurs.find(f => f.idfsseur === event.value);
    console.log('Détails du fournisseur sélectionné :', fournisseurSelectionne);
}

  edit(){
    this.approvisService.updateApprov(this.approvis).subscribe(
      (data)=>{
        console.log("Modification réussie :", data)
        this.modalRef.close(data)
      });
      this.ngOnInit();
  }

  annulEdit(){
    this.modalRef.close();
  }

}
