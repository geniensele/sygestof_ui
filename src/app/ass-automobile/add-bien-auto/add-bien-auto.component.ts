import { Component, EventEmitter, Input, OnChanges, OnInit, Output } from '@angular/core';
import { MessageService } from 'primeng/api';
import { BreadcrumbService } from 'src/app/app.breadcrumb.service';
import { AutomobileService } from 'src/app/services/automobile.service';
import { MarqueVehiculeService } from 'src/app/services/parametres/automobile/marque-vehicule.service';
import { ModeleVehiculeService } from 'src/app/services/parametres/automobile/modele-vehicule.service';
import { TypeVehiculeService } from 'src/app/services/parametres/automobile/type-vehicule.service';
import { UsageVehiculeService } from 'src/app/services/parametres/automobile/usage-vehicule.service';
import { UniteStatistiqueService } from 'src/app/services/parametres/unite-statistique.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-bien-auto',
  templateUrl: './add-bien-auto.component.html',
  styleUrls: ['./add-bien-auto.component.scss']
})
export class AddBienAutoComponent implements OnInit, OnChanges{

    statusBtn!:boolean;
    @Input()modelSouscripteur:any;
    routeItems: any[];
    rowrouteItems:number;
    filteredTypeVehi: any[];
    selectedTypeVehi: any;
    filteredMarcVehi: any[];
    selectedMarcVehi: any;
    filteredModVehi: any[];
    selectedModVehi: any;
    filteredUsageVehi: any[];
    selectedUsageVehi: any;
    filteredUnite: any[];
    selectedUnite: any;
    listVehicule: any;
    listMarque: any;
    listModele: any;
    valRadio: string;
    listUsage: any[];
    rowUsage: any;
    listTarification!: any;
    codeCate!: number;
    valCheck!: boolean;
    valCheckbdg!: boolean;
    valCheckdm!: boolean;
    valCheckinc!: boolean;
    valCheckvol!: boolean;
    valCheckioa!: boolean;
    listUnitesStat: any;
    filteredRemorque: any[];
    selectedRemorque: any;
    numagrement: string = '';
    tauxcom: number = 0;
    @Output()
    actualiserData= new EventEmitter();
    addBienDialog: boolean = false;
    submitted: boolean = false;
    constructor(private STypeVehi: TypeVehiculeService,  private SMarqueVehi: MarqueVehiculeService,
                private SModelevehi: ModeleVehiculeService, private SUsage: UsageVehiculeService,
                private _AutoService: AutomobileService,private _unista: UniteStatistiqueService,
                private messageService: MessageService,private breadcrumbService: BreadcrumbService){
                    this.breadcrumbService.setItems([
                        {label: 'UI Kit'},
                        {label: 'Messages'}
                    ]);
                }
    ngOnChanges(): void {
        this.ngOnInit();
     }
    ngOnInit(): void {
        this.selectedTypeVehi={id_typevehicule: 0, code_type: 0, typevehicule: 'Selectionné', datecreate: new Date()};
        this.selectedUsageVehi={id: 0, libelle: 'Selectionné', active: 0, categorie_id: 0, categorie: ''};
        this.selectedMarcVehi={idmarques: 0, code_type: 0, codemarque: 0, marques: 'Selectionné', datecreate: new Date()};
        this.selectedModVehi={idmodeles: 0, code_marque: 0, code_modele: 0, modeles: 'Selectionné', datecreate: new Date()};
        this.listTarification=[];
        this.rowrouteItems=0;
        this.selectedUnite={id_unsta:1, libunsta:"Kg"};
        this.valCheck=false;
        this.valCheckbdg=false;
        this.valCheckdm=false;
        this.valCheckinc=false;
        this.valCheckvol=false;
        this.valCheckioa=false;

/*         this.AutoModel.puisfiscale=12;
        this.AutoModel.nbrcylindre=15;
        this.AutoModel.anneefab=1990;
        this.AutoModel.nimmatrivehi="S11112";
        this.AutoModel.poidvehi=12333;
        this.AutoModel.tonnage=223;
        this.AutoModel.dtcirculation=new Date();
        this.AutoModel.nmoteurvehi="22222";
        this.AutoModel.nchassisvehi="3332111";
        this.AutoModel.nbrsiege=3;
        this.AutoModel.remorque=true;
        this.AutoModel.nimmatriremorque="22311";
        this.AutoModel.nchassisremorque="33212";
        this.AutoModel.dtdbcouv=new Date();
        this.AutoModel.dtficouve=new Date();
        this.AutoModel.valeurvehiassu=3000;
        this.AutoModel.assufrontiere=false; */
        this.routeItems = [
            {label: 'Exploitation'},
            {label: 'Remorque'},
            {label: 'Tarification'},
        ];
    }

      onremrq() {

        

      }

      filterRemorq(event: any) {
        }

    }

