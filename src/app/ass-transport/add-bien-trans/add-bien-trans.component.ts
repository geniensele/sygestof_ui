import { DatePipe } from '@angular/common';
import { Component, OnInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { CountryService } from 'src/app/demo/service/countryservice';
import { EmballageService } from 'src/app/services/parametres/emballage.service';
import { MoyenTransportService } from 'src/app/services/parametres/moyen-transport.service';
import { NatureMarchandiseService } from 'src/app/services/parametres/nature-marchandise.service';
import { OperationService } from 'src/app/services/parametres/operation.service';
import { PaysService } from 'src/app/services/parametres/pays.service';
import { ProvinceService } from 'src/app/services/parametres/province.service';
import { TypeMarchandiseService } from 'src/app/services/parametres/type-marchandise.service';
import { TypemodificationService } from 'src/app/services/parametres/typemodification.service';
import { UniteStatistiqueService } from 'src/app/services/parametres/unite-statistique.service';
import { VilleService } from 'src/app/services/parametres/ville.service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-add-bien-trans',
  templateUrl: './add-bien-trans.component.html',
  styleUrls: ['./add-bien-trans.component.scss']
})
export class AddBienTransComponent implements OnInit, OnChanges{

    listTarification!: any;
    statusBtn!:boolean;
    @Input()modelSouscripteur:any;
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
    selectedVille: any={ville_id: 0, libville: 'Selectionné', prov_id: 0};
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
    numagrement: string = '';
    tauxcom: number = 0;
    filteredAgeN: any[];
    selectedAgeN: any;
    filteredTarif: any[];
    selectedTarif: any;
    dataAgeNative:any[];
    filteredExtStocks: any[];
    selectedExtStocks: any;
    valext_stockage!: any;
    valprime_exep!:any;
    valsurprime_exep!:any;
    valtransbord!:any;
    //dateJour!: string;
    //DDate=new Date();
    listexstock!: any[];
    primeexep: number = 0;
    extstoc: number = 0;
    total: number = 0;
    rowsbien: any[] = []!;
    constructor(private _formBuilder: FormBuilder,private countryService: CountryService, private _nature: NatureMarchandiseService,
                private _emballage: EmballageService, private _unista: UniteStatistiqueService,
                private _pays: PaysService,  private _province: ProvinceService, private _ville: VilleService,
                private datepipe: DatePipe, private _typeMod: TypemodificationService,
                private _operat: OperationService,  private _moytrans: MoyenTransportService,
                private _typeMarc: TypeMarchandiseService){}
    ngOnChanges(): void {
       this.ngOnInit();
    }
    ngOnInit(): void {
        this.rowrouteItems=0;
        this.valext_stockage=[];
        this.valprime_exep=[];
        this.valsurprime_exep=[];
        this.valtransbord=[];
        this.selectedMoyenT={codemoyentrans:0, libmoyentrans:"Selectionné"};
        this.listexstock=[
            {
                "value": 1,
                "viewValue": "1 Mois"
              },
              {
                "value": 2,
                "viewValue": "2 Mois"
              },
              {
                "value": 3,
                "viewValue": "3 Mois"
              }
        ];
        this.dataAgeNative=[
            {
                "value": 1,
                "viewValue": "16 et 20 ans"
              },
              {
                "value": 2,
                "viewValue": "21 et 25 ans"
              },
              {
                "value": 3,
                "viewValue": "26 et 30 ans"
              }
        ];
        this.statusBtn=false;
        this.countryService.getCountries().then(countries => {
            this.countries = countries;
        });
        this.routeItems = [
            {label: 'Exploitation'},
            {label: 'Garante'},
            {label: 'Tarification'},
        ];
        this.collectionMarchandise();
        this.collectionEmballage();
        this.collectionPoids();
        this.collectionPays();
        this.collectionProvince();
        this.collectionTypeModification();
        this.collectionOperation();
        this.collectionMoyenTrans();

        //this.dateJour = this.datepipe.transform(date, 'yyyy-MM-dd')?.toString() || '';
        }

    selectedrouteItems(items : any){
        this.rowrouteItems=items;
    }

    filterCountry(event: any) {
        const filtered: any[] = [];
        const query = event.query;
        for (let i = 0; i < this.countries.length; i++) {
            const country = this.countries[i];
            if (country.name.toLowerCase().indexOf(query.toLowerCase()) == 0) {
                filtered.push(country);
            }
        }

        this.filteredCountries = filtered;
    }
    changeStepSuiv(){
        this.rowrouteItems+=1;
    }
    changeStepRet(){
        this.rowrouteItems-=1;
    }

    collectionMarchandise(){
        this._nature.collections().subscribe((data) => {
            this.listNature = data;
          });
    }

    filterMarchandise(event: any) {
        const filtered: any[] = [];
        const query = event.query;
        for (let i = 0; i < this.listNature.length; i++) {
            const country = this.listNature[i];
            if (country.libnmachrd.toLowerCase().indexOf(query.toLowerCase()) == 0) {
                filtered.push(country);
            }
        }

        this.filteredMarchandise = filtered;
    }

    collectionEmballage(){
        this._emballage.allcollection().subscribe((data) => {
            this.listEmballage = data;
          });
    }
    filterEmballage(event: any) {
        const filtered: any[] = [];
        const query = event.query;
        for (let i = 0; i < this.listEmballage.length; i++) {
            const country = this.listEmballage[i];
            if (country.libemballage.toLowerCase().indexOf(query.toLowerCase()) == 0) {
                filtered.push(country);
            }
        }

        this.filteredEmballage = filtered;
    }

    collectionPoids(){
        this._unista.Colletions().subscribe((data) => {
            this.listUnitesStat = data;

          });
    }

    filterPoids(event: any) {
        const filtered: any[] = [];
        const query = event.query;
        for (let i = 0; i < this.listUnitesStat.length; i++) {
            const country = this.listUnitesStat[i];
            if (country.libunsta.toLowerCase().indexOf(query.toLowerCase()) == 0) {
                filtered.push(country);
            }
        }

        this.filteredPoids = filtered;
    }

    collectionPays(){
        this._pays.allcollection().subscribe((data) => {
            this.listPays = data;
          });
    }
    filterPays(event: any) {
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

    collectionProvince(){
        this._province.AllColletions().subscribe((data) => {
            this.listprovince = data;
          });
    }

    filterProvince(event: any) {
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

    onchargeVille() {
      this.selectedVille=  {ville_id: 0, libville: 'Selectionné', prov_id: 0};
        this._ville.collectionVbyprov(this.selectedProvince.id).subscribe((data) => {
          this.listVillebyprov = data;
         });
      }

      filterVille(event: any) {
        const filtered: any[] = [];
        const query = event.query;
        for (let i = 0; i < this.listVillebyprov.length; i++) {
            const country = this.listVillebyprov[i];
            if (country.libville.toLowerCase().indexOf(query.toLowerCase()) == 0) {
                filtered.push(country);
            }
        }

        this.filteredVille = filtered;
    }
    collectionTypeModification(){
        this._typeMod.allcollection().subscribe((data) => {
            this.listTypeModifications = data;
          });
    }

    filterTypeM(event: any) {
        const filtered: any[] = [];
        const query = event.query;
        for (let i = 0; i < this.listTypeModifications.length; i++) {
            const country = this.listTypeModifications[i];
            if (country.libtypemodi.toLowerCase().indexOf(query.toLowerCase()) == 0) {
                filtered.push(country);
            }
        }

        this.filteredtypeM = filtered;
    }

    collectionOperation(){
        this._operat.collections().subscribe((data) => {
            this.listOperation = data;
          });
    }

    filterOperation(event: any) {
        const filtered: any[] = [];
        const query = event.query;
        for (let i = 0; i < this.listOperation.length; i++) {
            const country = this.listOperation[i];
            if (country.liboperation.toLowerCase().indexOf(query.toLowerCase()) == 0) {
                filtered.push(country);
            }
        }

        this.filteredOperation = filtered;
    }
    collectionMoyenTrans(){
        this._moytrans.collections().subscribe((data) => {
            this.listMoyenTransport = data;
          });
    }

    filterMoyenTrans(event: any) {
        const filtered: any[] = [];
        const query = event.query;
        for (let i = 0; i < this.listMoyenTransport.length; i++) {
            const country = this.listMoyenTransport[i];
            if (country.libmoyentrans.toLowerCase().indexOf(query.toLowerCase()) == 0) {
                filtered.push(country);
            }
        }

        this.filteredMoyenT = filtered;
    }


    filterExtStocks(event: any) {
        const filtered: any[] = [];
        const query = event.query;
        for (let i = 0; i < this.listexstock.length; i++) {
            const country = this.listexstock[i];
            if (country.viewValue.toLowerCase().indexOf(query.toLowerCase()) == 0) {
                filtered.push(country);
            }
        }

        this.filteredExtStocks = filtered;
    }

    filterAgeNavire(event: any) {
        const filtered: any[] = [];
        const query = event.query;
        for (let i = 0; i < this.dataAgeNative.length; i++) {
            const country = this.dataAgeNative[i];
            if (country.viewValue.toLowerCase().indexOf(query.toLowerCase()) == 0) {
                filtered.push(country);
            }
        }

        this.filteredAgeN = filtered;
    }

  


}
