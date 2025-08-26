import { trim } from 'jquery';
import { Component, OnInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { AssureService } from 'src/app/services/parametres/assure.service';
import { Table } from 'primeng/table';

@Component({
  selector: 'app-list-souscript',
  templateUrl: './list-souscript.component.html',
  styleUrls: ['./list-souscript.component.scss']
})
export class ListSouscriptComponent implements OnInit, OnChanges{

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
      onGlobalFilter(table: Table, event: Event) {
        table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
    }
}
