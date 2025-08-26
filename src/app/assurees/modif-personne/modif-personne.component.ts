import { Component, OnInit, OnChanges, Input } from '@angular/core';
import { log } from 'console';
import { MessageService } from 'primeng/api';
import { BreadcrumbService } from 'src/app/app.breadcrumb.service';
import { AssureService } from 'src/app/services/parametres/assure.service';
import { PaysService } from 'src/app/services/parametres/pays.service';
import { ProfessionService } from 'src/app/services/parametres/profession.service';
import { ProvinceService } from 'src/app/services/parametres/province.service';
import { VilleService } from 'src/app/services/parametres/ville.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-modif-personne',
  templateUrl: './modif-personne.component.html',
  styleUrls: ['./modif-personne.component.scss']
})
export class ModifPersonneComponent implements OnInit, OnChanges{

    @Input()souscriptModel:any;
    selectedProfession: any={id_profession: 0, libprofession: 'Selectionner'};
    selectedPays:any={pays_id: '00', libpays: 'Selectionner'};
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
    constructor(private _profession: ProfessionService, private _pays: PaysService,
        private _province: ProvinceService,  private _ville: VilleService,
        private _assure: AssureService,private service: MessageService,
        private breadcrumbService: BreadcrumbService){
            this.breadcrumbService.setItems([
                {label: 'UI Kit'},
                {label: 'Messages'}
            ]);
        }
    ngOnChanges(): void {
        this.ngOnInit();
     }
    ngOnInit(): void {
        this.collectionProfession();
        this.collectionPays();
        this.collectionProvince();
        this.selectedProfession=this.listProfession.find(x=>x.id_profession==this.souscriptModel.id_profession);
        this.selectedPays=this.listPays.find(x=>x.pays_id==this.souscriptModel.paetassu);
        this.selectedProvince=this.listprovince.find(x=>x.codeprovince==this.souscriptModel.provassu);
        this.collectionVbyprov();
        setTimeout(() => {
            this.selectedCommune=this.listVillebyprov.find(x=>x.libville==this.souscriptModel.adcoassu);
        }, 800);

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

    onUpdateSouscripteur(){
        this.souscriptModel.id_profession=this.selectedProfession.id_profession;
        this.souscriptModel.paetassu=this.selectedPays.pays_id;
        this.souscriptModel.provassu=this.selectedProvince.id;
        this.souscriptModel.adcoassu=this.selectedCommune.ville_id;

        this._assure.editAssure(this.souscriptModel).subscribe({
            next: (res:any)=>{
                 if (res.id_persphysique > 0) {
                    if (res.reponse == 0) {
                     //Swal.fire('Contact', 'Opération reussie avec succès!!', 'success');
                     this.service.add({ key: 'tst', severity: 'success', summary: 'Success Message', detail: 'Modification reussi!' });
                    }else {
                        this.service.add({ key: 'tst', severity: 'error', summary: 'Error Message', detail: 'Modification echouée!' });
                       // Swal.fire('Contact', 'Existe déjà', 'warning');
                      }
                }
            }, error:(err) =>{

            },
        });
      }


}
