import { trim } from 'jquery';
import { Component, Input, OnChanges, OnInit } from '@angular/core';
import { AssureService } from 'src/app/services/parametres/assure.service';
import { Table } from 'primeng/table';

@Component({
  selector: 'app-list-souscript-auto',
  templateUrl: './list-souscript-auto.component.html',
  styleUrls: ['./list-souscript-auto.component.scss']
})
export class ListSouscriptAutoComponent implements OnInit, OnChanges{

    modelSouscripteur:any;
    statusForm!:number;
    indiceZone: any = 0;
    ResultatSearch: any[] = [];
    tabletest: number = 0;
    textnotfound!: string;
    indiceAffiche: any = 0;
    loading:boolean = true;
    cols: any[] = [];
    selectedSouscript: any[] = [];
    constructor(private _assure: AssureService){}
    ngOnChanges(): void {
        this.statusForm=0;
        this.ngOnInit();
    }
    ngOnInit(): void {
        this.cols = [
            { field: 'denomination', header: 'denomination' },
            { field: 'rccmassu', header: 'rccmassu' },
            { field: 'nifassu', header: 'nifassu' },
        ];
    }


      addContact(result: any){
        this.modelSouscripteur=result;
        this.statusForm=1;
      }
      addSouscript(){
        this.statusForm=2;
      }
      editSous(item: any){

      }

      onGlobalFilter(table: Table, event: Event) {
        table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
    }

}
