import { Component, Input, OnInit, Output } from '@angular/core';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { client } from 'src/app/entities/client';
import { facture } from 'src/app/entities/factures';
import { ClientService } from 'src/app/services/client.service';
import { FacturesService } from 'src/app/services/factures.service';
import { AddfactureComponent } from '../addfacture/addfacture.component';
import { EditfactureComponent } from '../editfacture/editfacture.component';
import { facturmodel } from 'src/app/models/factureModel';
import { paramodel } from 'src/app/models/paramodel';

@Component({
  selector: 'app-listfacture',
  templateUrl: './listfacture.component.html',
  styleUrls: ['./listfacture.component.scss']
})
export class ListfactureComponent implements OnInit{

  constructor(
    private factureservice: FacturesService,
    private dialogservice : DialogService,
    private clientservice : ClientService
  ){}

  @Output() param: paramodel = new paramodel();
  @Input() parame!: paramodel;
  facture: facturmodel[]=[];
  client: client[]=[];
  modalRef: DynamicDialogRef;
  nomclient : any;
  isChildVisible = false;

  ngOnInit(): void {
    this.collectfactur();
  }

  detailparam(model : facturmodel){
    console.log("le model  : "+model);
    this.initialparam();
    this.param.idclient= model.idclient;
    this.param.nomclient= model.nomclient;
    this.param.idfacture= model.idfacture;
    this.param.montanttotal= model.montanttotal;
    this.isChildVisible = true;
  }

  initialparam(){
    console.log(this.param);
    this.param= new paramodel();
    this.param.idclient=0;
    this.param.nomclient= "";
    this.param.idfacture=0;
    this.param.montanttotal=0;
    this.isChildVisible = true;
  }

  actuelFact(){
    this.collectfactur();
  }

  collectfactur(){
    this.factureservice.collectionModFact().subscribe(
      (data)=>{
        this.facture= data
      });
  }

  openModal(){
    this.modalRef= this.dialogservice.open(AddfactureComponent,{
      width: "500px",
      header: "Ajout Facture"
    });
    this.modalRef.onClose.subscribe(
      ()=>{
        this.collectfactur();
      });
  }

  editModal(datafactur: any){
    this.modalRef = this.dialogservice.open(EditfactureComponent,{
      width: "700px",
      header: "Modification",
      data:{
        datafactur:datafactur
      }
    });
    this.modalRef.onClose.subscribe(
      ()=>{
        this.collectfactur();
      })
  }

  search(){
    if(this.nomclient==""){
        this.ngOnInit();
    }
    else{
        this.facture=this.facture.filter(res=>{
            return res.nomclient.toLocaleLowerCase().match(this.nomclient.toLocaleLowerCase());
        })
    }
}

}
