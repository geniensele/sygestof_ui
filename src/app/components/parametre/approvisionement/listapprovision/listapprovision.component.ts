import { ChangeDetectorRef, Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { approvisionement } from 'src/app/entities/approvisionement';
import { ApprovisionementService } from 'src/app/services/approvisionement.service';
import { ListfournisseurComponent } from '../../fournisseurs/listfournisseur/listfournisseur.component';
//import { ChoixfsseurComponent } from '../choixfsseur/choixfsseur/choixfsseur.component';
import { paramodel } from 'src/app/models/paramodel';
import { fournisseur } from 'src/app/entities/fournisseur';
import { FournisseurService } from 'src/app/services/fournisseur.service';
import { MessageService } from 'primeng/api';
import { AddfournisseurComponent } from '../../fournisseurs/addfournisseur/addfournisseur.component';
import { AddapprovisionComponent } from '../addapprovision/addapprovision.component';
import { approvismodel } from 'src/app/models/approvmodel';
import { EditapprovisionComponent } from '../editapprovision/editapprovision.component';

@Component({
  selector: 'app-listapprovision',
  templateUrl: './listapprovision.component.html',
  styleUrls: ['./listapprovision.component.scss']
})
export class ListapprovisionComponent implements OnInit, OnChanges{

  constructor(
    private approvisService: ApprovisionementService,
    private dialogservice : DialogService,
    private fsseurservice : FournisseurService,
    //private messagerieservice : MessageService,
    private cdRef: ChangeDetectorRef
  ){}

  ngOnChanges(): void {

  }
  
  approvis:approvismodel[]=[];
  fournisseur : fournisseur[]=[];
  nomfsseur : any;
  modalRef!: DynamicDialogRef
  //detailapprovis: approvismodel[]=[]

  @Output() param : paramodel = new paramodel()
  @Input() parame !: paramodel 

  detailparam(model : approvismodel){
    //this.param= new paramodel();
    this.initialiser();
    this.param.idfsseur= model.idfsseur;
    this.param.nomfsseur= model.nomfsseur;
    this.param.idapprov= model.idapprov;
    this.param.montantapprov= model.montantapprov;
  } 


  initialiser(){
    this.param=new paramodel()
    this.param.idfsseur=0;
    this.param.idapprov=0;
    this.param.nomfsseur="";
    this.param.montantapprov=0;
  }

  ngOnInit(): void {
    this.collectApprov();
  }

  //pr forcer le changement
  onDetApprovChange() {
    console.log("Événement reçu ! Mise à jour des données...");
    this.collectApprov(); // Mise à jour des données
    this.cdRef.detectChanges(); // 👈 Forcer Angular à voir le changement immédiatement
}



  collectApprov(){
    this.approvisService.collectionApprov().subscribe(
      (data)=>{
        this.approvis=data
      })
  }


  openModal(){
    this.modalRef= this.dialogservice.open(AddapprovisionComponent,{
      width : '500px',
      header: 'Selectionner Article',
    })
    this.modalRef.onClose.subscribe(
      ()=>{
        this.collectApprov()
      })
    }

  actuelApprov(){
    this.collectApprov();
  }
  

  collectfsseur(){
    this.fsseurservice.collectionFsseur().subscribe(
      (data)=>{
        this.fournisseur=data
      })
  }

  onfiltredata(cdfsseur:any){
    console.log(cdfsseur);
    
    this.approvis = this.approvis.filter(approvis => approvis.idfsseur==cdfsseur);
    if(this.approvis.length==0){
      this.approvisService.collectionApprov().subscribe(
        (data)=>{
          this.approvis= data.filter(approvis => approvis.idfsseur==cdfsseur);
        }
      )
    }
  }

  editModal(datapprov: any){
    this.modalRef= this.dialogservice.open(EditapprovisionComponent,{
      header: "Modification",
      width: "500px",
      data :{
        datapprov: datapprov
      }
    });
    this.modalRef.onClose.subscribe((
      ()=>{
        this.collectApprov()
      }))
  }
  
  search(){
    if(this.nomfsseur==""){
        this.ngOnInit();
    }
    else{
        this.approvis=this.approvis.filter(res=>{
            return res.nomfsseur.toLocaleLowerCase().match(this.nomfsseur.toLocaleLowerCase());
        })
    }
}


}