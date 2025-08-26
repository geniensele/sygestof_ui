import { Component, Input, OnInit } from '@angular/core';
import { Table } from 'primeng/table';
import * as printJS from 'print-js';
import { AutomobileService } from 'src/app/services/automobile.service';
import { LoaderService } from 'src/app/shared/services/loader.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-details-souscript-auto',
  templateUrl: './details-souscript-auto.component.html',
  styleUrls: ['./details-souscript-auto.component.scss']
})
export class DetailsSouscriptAutoComponent implements OnInit{

    @Input() modelSouscripteur: any;
    dataSource!: any;
    dataSourceHisto!:any;
    _dataSource!: any;
    rowsbien: any[] = [];
  _rowsbien: any[] = [];
    _rowsHisto: any[] = [];
    numpolice!: string;
    idBien!: number;
    count: any = 'Nouveau';
    loading:boolean = true;
    status!:boolean;
    countline: number = 0;
    statusEnCours!:boolean;
    paymentOptions: any[];
    valSelect: any={name: 'Simple', value: 1};
    cols: any[] = [];
    selectedSouscript: any[] = [];
    indice!:number;
    flotte!:boolean;
    constructor(private loaderService: LoaderService,
                private _AutoService: AutomobileService){}
    ngOnInit(): void {
        console.log(this.modelSouscripteur);

        this.indice=1;
        this.rowsbien = [];
        this._rowsHisto = [];
        this.status=false;
        this.flotte=false;
        this.statusEnCours=false;
        this.getAssEnCours();
        this.paymentOptions = [
            {name: 'Simple', value: 1},
            {name: 'Flotte', value: 2}
        ];

        this.cols = [
            { field: 'numepoli', header: 'numepoli' },
            { field: 'type_garantie', header: 'type_garantie' },
            { field: 'lib_dureass', header: 'lib_dureass' },
            { field: 'primnett', header: 'primnett' },
            { field: 'fraisacc', header: 'fraisacc' },
            { field: 'tvajoute', header: 'tvajoute' },
            { field: 'primetotale', header: 'primetotale' }
        ];
    }

    getAssEnCours() {
        this._AutoService.listBiensAssEnCours(this.modelSouscripteur.id_persphysique ?? 0, 1).subscribe({
          next: (res) => {
            this._rowsbien = res;
            this.rowsbien=this._rowsbien.filter(x=>x.flotte==this.flotte);
            this.dataSource = this.rowsbien;
            if (this.rowsbien.length < 1) {
              this.count = '(' + this.rowsbien.length + ') Dossier En cours...';
              this.countline= this.rowsbien.length;
            } else {
              this.count = '(' + this.rowsbien.length + ') Dossiers En cours...';
              this.countline= this.rowsbien.length;
            }
            this.rowsbien.forEach(e => {
              this.numpolice = e.numepoli;
              this.idBien = e.id;
            });
            this.statusEnCours=true;
          },
          error: (err) => {
            console.log(err);
          }
        });
      }

      openAddBien() {
        }

        onChangeBtn(){
            if(this.valSelect.value==1){
                this.onbtnsimple()
                this.indice=1;
                this.flotte=false;
            }else if(this.valSelect.value==2){
                this.onbtnflotte()
                this.indice=2;
                this.flotte=true;
            }
   }
        onbtnsimple(){
            //this.modelSouscripteur.flotte=false;
            this.rowsbien=this._rowsbien.filter(x=>x.flotte==false);
            this.dataSource = this.rowsbien;

              this.count = '(' + this.rowsbien.length + ') Dossier En cours...';
              this.countline= this.rowsbien.length;
            this.rowsbien.forEach(e => {
              this.numpolice = e.numepoli;
              this.idBien = e.id;
            });
          }

          onbtnflotte(){
            //this.modelSouscripteur.flotte=true;
            this.rowsbien=this._rowsbien.filter(x=>x.flotte==true);
            this.dataSource = this.rowsbien;
              this.count = '(' + this.rowsbien.length + ') Dossiers En cours...';
              this.countline= this.rowsbien.length;
            this.rowsbien.forEach(e => {
              this.numpolice = e.numepoli;
              this.idBien = e.id;
            });
          }
          onGlobalFilter(table: Table, event: Event) {
            table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
        }

        editSous(row: any){

        }

          openPaiement() {

/* this.dialog.open(PaiementCashComponent, {
  data: this._listassurance,
  width: "25%",
  disableClose: true
}).afterClosed().subscribe(res => {
  this.getAssEnCours();
  this.getAssHisto();
}); */
}
onclickTab(ev: any){
    if(ev.index==0){
      this.getAssEnCours();
    }else if(ev.index==1){
    }
  }
  onPrint(report: any) {
    //alert(data.body.report);
    //printJS({ printable: data.body.report, type: 'pdf', base64: true, showModal: true });
    /*this.dialog.open(ModalDetailComponent, {
      data: report.contrat,
      width: "70%",
      disableClose: true
    }).afterClosed().subscribe(res => {
      //console.log(`Dialog result: ${res}`);
    });*/
    this._AutoService.getReportBien(report.id_assbien).subscribe(
      (data) => {
        /* this.report = data.body.report;
        this.paramDialog=new paramModel();
        this.paramDialog.modalDialog=true;
        this.paramDialog.id=2; */
        //alert(data.body.report);
        printJS({ printable: data.body.report, type: 'pdf', base64: true, showModal: true });
        /* this.dialog.open(ModalDetailComponent, {
          data: data.body.report,
          width: "70%",
          disableClose: true
        }).afterClosed().subscribe(res => {
          //console.log(`Dialog result: ${res}`);
        }); */
      }
    );
  }
  onQuittance(id: number) {
    this._AutoService.getQuittanceAss(id).subscribe(
      (data: any) => {
        console.log(data.quitance);

        //this.report = data;
        //alert(data.body.report);
        //printJS({ printable: data.body.report, type: 'pdf', base64: true, showModal: true });
        if (data.quitance == null) {
          Swal.fire('Quittance', 'Y a n\'as pas', 'warning');
        } else {
            printJS({ printable: data.quitance, type: 'pdf', base64: true, showModal: true });
            /* this.report = data.quitance
            this.paramDialog=new paramModel();
            this.paramDialog.modalDialog=true;
            this.paramDialog.id=2; */
         /*  this.dialog.open(ModalDetailComponent, {
            data: data.quitance,
            width: "70%",
            disableClose: true
          }).afterClosed().subscribe(res => {
            //console.log(`Dialog result: ${res}`);
          }); */
        }
      });
  }
  onPrintCertificat(report: any) {
    printJS({ printable: report.certificat, type: 'pdf', base64: true, showModal: true });
    /* this.report = report.certificat;
            this.paramDialog=new paramModel();
            this.paramDialog.modalDialog=true;
            this.paramDialog.id=2; */
    /* this.dialog.open(ModalDetailComponent, {
      data: report.certificat,
      width: "70%",
      disableClose: true
    }).afterClosed().subscribe(res => {
      //console.log(`Dialog result: ${res}`);
    }); */
  }

  onEnvoieMail(id: number) {
    this._AutoService.envoieMail(id).subscribe(
      (data: any) => {
        if (data) {
          Swal.fire('Envoie Mail', 'Envoie Certificat avec succès!!', 'success');
        } else {
          Swal.fire('Envoie Mail', 'Envoie Certificat echouée', 'error');
        }
      }
    );
}

demandeCertificat(param: any) {
    let paramId = new Array();
    paramId.push(param.id);
  }

  actualiser(){
   this.getAssEnCours();
  }
}
