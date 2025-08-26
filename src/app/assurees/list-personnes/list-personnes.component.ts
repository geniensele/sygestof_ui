import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Table } from 'primeng/table';
import { AssureService } from 'src/app/services/parametres/assure.service';

@Component({
  selector: 'app-list-personnes',
  templateUrl: './list-personnes.component.html',
  styleUrls: ['./list-personnes.component.scss']
})
export class ListPersonnesComponent implements OnInit{

    btnOptions: any[];
    valSelect: any={name: 'Physique', value: 1};
    dataSource: any;
    cols: any[] = [];
    selectedPersonne: any[] = [];
    indice!:number;
    souscriptModel:any;
    modelSouscripteur:any;
    statusForm!:number;
    //@Output()eventOut= new EventEmitter();
    constructor(private _assurepersService: AssureService){}
    ngOnInit(): void {
        this.statusForm=0;
        this.indice=1;
        this.btnOptions = [
            {name: 'Physique', value: 1},
            {name: 'Entreprise', value: 2}
        ];
        this.getpersonne(0);
        this.cols = [
            { field: 'nomassu', header: 'nomassu' },
            { field: 'pstnassu', header: 'pstnassu' },
            { field: 'prenassu', header: 'prenassu' },
            { field: 'profassu', header: 'profassu' },
            { field: 'telassu', header: 'telassu' },
        ];
        this.valSelect.value==1;
    }

    getpersonne(type: number) {
        this._assurepersService.allpersassure(type).subscribe((res: any) => {
          this.dataSource = res;

          //this.dataSource = res;
          //this.type = type;

        });
      }

    onChangeBtn(){
        if(this.valSelect.value==1){
            this.getpersonne(0);
            this.indice=1;
        }else if(this.valSelect.value==2){
            this.getpersonne(1);
            this.indice=2;
        }
    }

    onGlobalFilter(table: Table, event: Event) {
        table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
    }

    editSous(row: any){
        this.souscriptModel=row;
    }

    onDetail(row: any){
        this.modelSouscripteur=row;
    }

}
