import { Component, Input, OnInit, OnChanges } from '@angular/core';
import { AutomobileService } from 'src/app/services/automobile.service';
import { LoaderService } from 'src/app/shared/services/loader.service';

@Component({
  selector: 'app-details-assurees',
  templateUrl: './details-assurees.component.html',
  styleUrls: ['./details-assurees.component.scss']
})
export class DetailsAssureesComponent implements OnInit, OnChanges{

    @Input() modelSouscripteur:any;
    selectedOptions: any={id: 0,libelle: "Type d'assurance"};
    filteredOptions: any[];
    optionDate:any[];
    indiceDetails!: number;
    constructor(private loaderService: LoaderService,
        private _AutoService: AutomobileService){}
        ngOnChanges(): void {
            this.onSelected();
            //this.ngOnInit();
        }
    ngOnInit(): void {
        this.indiceDetails=0;
        this.optionDate=[
            {id: 1,libelle: "Transport"},
            {id: 2,libelle: "Automobile"}
        ];

    }

    filterOptions(event: any) {
        const filtered: any[] = [];
        const query = event.query;
        for (let i = 0; i < this.optionDate.length; i++) {
            const country = this.optionDate[i];
            if (country.libelle.toLowerCase().indexOf(query.toLowerCase()) == 0) {
                filtered.push(country);
            }
        }

        this.filteredOptions = filtered;
    }

    onSelected(){
        if(this.selectedOptions.id==1){
        }else if(this.selectedOptions.id==2){
        }
    }



}
