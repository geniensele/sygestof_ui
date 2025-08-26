import { Component, OnInit, Input } from '@angular/core';
import { Table } from 'primeng/table';
import * as printJS from 'print-js';
import { LoaderService } from 'src/app/shared/services/loader.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-details-souscript',
  templateUrl: './details-souscript.component.html',
  styleUrls: ['./details-souscript.component.scss']
})
export class DetailsSouscriptComponent implements OnInit{

    @Input() modelSouscripteur: any;
    newTransport: any;
    dataSource!: any;
    _dataSource!: any;
    rowsbien: any[] = [];
    _rowsHisto: any[] = [];
    numpolice!: string;
    idBien!: number;
    count: any = 'Nouveau';
    loading:boolean = true;
    status!:boolean;
    report: string;
    cols: any[] = [];
    _cols: any[] = [];
    selectedSouscript: any[] = [];
    constructor(private loaderService: LoaderService){}
    ngOnInit(): void {
        this.rowsbien = [];
        this._rowsHisto = [];
        this.status=false;
        this.cols = [
            { field: 'numepoli', header: 'numepoli' },
            { field: 'type_garantie', header: 'type_garantie' },
            { field: 'libmarchand', header: 'libmarchand' },
            { field: 'primnett', header: 'primnett' },
            { field: 'fraisacc', header: 'fraisacc' },
            { field: 'msurpapp', header: 'msurpapp' },
            { field: 'tvajoute', header: 'tvajoute' },
            { field: 'mtriordi', header: 'mtriordi' }
        ];
        this._cols = [
            { field: 'numepoli', header: 'numepoli' },
            { field: 'numcertificat', header: 'numcertificat' },
            { field: 'primnett', header: 'primnett' },
            { field: 'fraisacc', header: 'fraisacc' },
            { field: 'msurpapp', header: 'msurpapp' },
            { field: 'tvajoute', header: 'tvajoute' },
            { field: 'mtriordi', header: 'mtriordi' }
        ];
    }


      openAddBien() {
        }

        onclickTab(ev: any){
        }

        editBien(row : any){

        }
          onPrintCertificat(report: any) {
            console.log(report.certificat);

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

     onGlobalFilter(table: Table, event: Event) {
        table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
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
      actualiser(){
      }
}
