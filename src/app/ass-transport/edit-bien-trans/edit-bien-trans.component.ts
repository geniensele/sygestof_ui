import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-edit-bien-trans',
  templateUrl: './edit-bien-trans.component.html',
  styleUrls: ['./edit-bien-trans.component.scss']
})
export class EditBienTransComponent implements OnInit{

    @Input() newTransport:any;
    statusBtn!:boolean;
    routeItems: any[];
    rowrouteItems:any;
    filteredCountries: any[];
    filteredMarchandise: any[];
    countries: any[];
    selectedCountryAdvanced: any[];
    selectedMarchandise: any;
    filteredEmballage: any[];
    selectedEmballage: any;
    valRadio: string;
    valCheck: string[] = [];
    listNature: any[] = [];
    listEmballage: any[] = [];
    listUnitesStat: any;
    filteredPoids: any[];
    selectedPoids: any;
    listPays!: any[];
    filteredPays: any[];
    selectedPays: any;
    listprovince: any;
    filteredProvince: any[];
    selectedProvince: any;
    listVillebyprov: any;
    filteredVille: any[];
    selectedVille: any;
    dateJour!: Date;
    listTypeModifications: any[] = [];
    filteredtypeM: any[];
    selectedtypeM: any;
    listOperation: any[] = [];
    filteredOperation: any[];
    selectedOperation: any;
    listMoyenTransport: any[] = [];
    filteredMoyenT: any[];
    selectedMoyenT: any;
    filteredTypeM: any[];
    selectedTypeM: any;
    listTarif!: any[];
    data!: any;
    numagrement: String = '';
    tauxcom: number = 0;
    constructor(){}
    ngOnInit(): void {

    }



}
