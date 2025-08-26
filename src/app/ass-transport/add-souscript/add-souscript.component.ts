import { Component, OnInit } from '@angular/core';
import { CountryService } from 'src/app/demo/service/countryservice';
import { AssureService } from 'src/app/services/parametres/assure.service';
import { PaysService } from 'src/app/services/parametres/pays.service';
import { ProfessionService } from 'src/app/services/parametres/profession.service';
import { ProvinceService } from 'src/app/services/parametres/province.service';
import { VilleService } from 'src/app/services/parametres/ville.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-souscript',
  templateUrl: './add-souscript.component.html',
  styleUrls: ['./add-souscript.component.scss']
})
export class AddSouscriptComponent implements OnInit{
    paymentOptions: any[];
    selectedProfession: any={id_profession: 0, libprofession: 'Selectionner'};
    selectedPays:any={pays_id: 'CD', libpays: 'République démocratique du Congo'};
    selectedProvince:any={id: 0, codeprovince: '', province: 'Selectionner'};
    selectedCommune:any={ville_id: 0, libville: 'Selectionner', prov_id: 0};
    filteredProfession: any[];
    filteredPays: any[];
    filteredProvince: any[];
    filteredCommune: any[];
    countries: any[];
    optionSelected1!:boolean;
    optionSelected2!:boolean;
    valSelect: any;
    valRadio: string;
    listProfession!: any[];
    listPays!: any[];
    listprovince!: any[];
    listVillebyprov!: any[];
    constructor(private countryService: CountryService,  private _profession: ProfessionService,
                private _pays: PaysService, private _province: ProvinceService,
                private _ville: VilleService, private _assure: AssureService){}
    ngOnInit(): void {

        this.optionSelected1=false;
        this.optionSelected2=false;
        this.paymentOptions = [
            {name: 'Physique', value: 1},
            {name: 'Entreprise', value: 2}
        ];
        this.collectionProfession();
        this.collectionPays();
        this.collectionProvince();
    }

    collectionProfession(){
        this._profession.allcollection().subscribe({
            next: (data: any) => {
                this.listProfession = data;
              }, error: (err:any)=>{

              }
        });
    }

    collectionPays(){
        this._pays.allcollection().subscribe({
            next:(data:any) => {
                this.listPays = data;
              }, error:(err: any) => {

              },
        });
    }
    collectionProvince(){
        this._province.AllColletions().subscribe({
            next:(data) => {
                this.listprovince = data;
              }, error:(err)=> {

              },
        });
    }
    collectionVbyprov() {
        this.selectedCommune={ville_id: 0, libville: 'Selectionner', prov_id: 0};
        this._ville.collectionVbyprov(this.selectedProvince.id).subscribe({
            next:(data) => {
                this.listVillebyprov = data;
              },error:(err) => {

              },
        });
      }



    filterProfession(event : any) {
        const filtered: any[] = [];
        const query = event.query;
        for (let i = 0; i < this.listProfession.length; i++) {
            const country = this.listProfession[i];
            if (country.libprofession.toLowerCase().indexOf(query.toLowerCase()) == 0) {
                filtered.push(country);
            }
        }

        this.filteredProfession = filtered;
    }
    filterPays(event : any) {
        const filtered: any[] = [];
        const query = event.query;
        for (let i = 0; i < this.listPays.length; i++) {
            const country = this.listPays[i];
            if (country.libpays.toLowerCase().indexOf(query.toLowerCase()) == 0) {
                filtered.push(country);
            }
        }

        this.filteredPays = filtered;
    }

    filterProvince(event : any) {
        const filtered: any[] = [];
        const query = event.query;
        for (let i = 0; i < this.listprovince.length; i++) {
            const country = this.listprovince[i];
            if (country.province.toLowerCase().indexOf(query.toLowerCase()) == 0) {
                filtered.push(country);
            }
        }

        this.filteredProvince = filtered;
    }

    filterCommune(event : any) {
        const filtered: any[] = [];
        const query = event.query;
        for (let i = 0; i < this.listVillebyprov.length; i++) {
            const country = this.listVillebyprov[i];
            if (country.libville.toLowerCase().indexOf(query.toLowerCase()) == 0) {
                filtered.push(country);
            }
        }

        this.filteredCommune = filtered;
    }

    changeSelected=(): void=>{
       if(this.valSelect.value==1){
            this.optionSelected1=true;
            this.optionSelected2=false;
       }else if(this.valSelect.value==2){
        this.optionSelected1=false;
        this.optionSelected2=true;
       }
    }

}
