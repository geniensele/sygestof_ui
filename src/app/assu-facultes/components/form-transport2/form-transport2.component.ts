import { trim } from 'jquery';
import { DatePipe } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, Validators, FormGroup, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import * as printJS from 'print-js';
import { AppModel, typeMarchandiseModel } from 'src/app/parametres/models/AppModels';
import { paramModel } from 'src/app/parametres/models/ParamsModel';
import { transportModel } from 'src/app/parametres/models/TransportModel';
import { userLogin } from 'src/app/parametres/models/userlogin';
import { ConfigSnecaService } from 'src/app/parametres/services/config-sneca.service';
import { AssureService } from 'src/app/parametres/services/parametres/assure.service';
import { PaysService } from 'src/app/parametres/services/parametres/pays.service';
import { ProfessionService } from 'src/app/parametres/services/parametres/profession.service';
import { ProvinceService } from 'src/app/parametres/services/parametres/province.service';
import { TypeMarchandiseService } from 'src/app/parametres/services/parametres/type-marchandise.service';
import { VilleService } from 'src/app/parametres/services/parametres/ville.service';
import { SnecaService } from 'src/app/parametres/services/sneca.service';
import { LoaderService } from 'src/app/shared/services/loader.service';
import { StorageService } from 'src/app/shared/services/storage.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-form-transport2',
  templateUrl: './form-transport2.component.html',
  styleUrls: ['./form-transport2.component.css']
})
export class FormTransport2Component implements OnInit{

 dataSource: any;
  _dataSource: any;
  paramPolice!: paramModel;
  idBien!: number;
  idSorti!: number;
  _listassurance!: transportModel[];
  ResultatSearch: any[] = [];
  search!: string;
  indiceZone: any = 0;
  indiceAffiche: any = 0;
  textnotfound!: string;
  userLogin !: userLogin;
  numpolice!: string;
  status!:boolean;
  json: any = [];
  listprovince: any;
  listDevise !: AppModel[];
  listTypeModifications !: AppModel[];
  listProfession: any;
  listPays!: any[];
  listEmballage!: AppModel[];
  listMoyenTransport!: AppModel[];
  listGaranties!: AppModel[];
  listTypeMarchandise!: typeMarchandiseModel[];
  listVilles!: AppModel[];
  listVillebyprov: any;

  rowsbien: any[] = [];
  _rowsHisto: any[] = [];
  typeperson!: string;
  libTypeMarchandise!: string;
  count: any = 'Nouveau';

  report: any;

  FormSearch = this._formBuilder.group({
    search: ['', Validators.required]
  });

  FormSouscripteur1 = this._formBuilder.group({

    id_persphysique: [0],
    rccmassu: [''],
    id_profession: ['', Validators.required],
    nifassu: [''],
    avenuassu: ['', Validators.required],
    telassu: ['', Validators.required],
    mailassu: ['', Validators.required],
    provassu: ['', Validators.required],
    adcoassu: ['', Validators.required],
    adqtassu: ['', Validators.required],
    adnuassu: ['', Validators.required],
    desoassu: [''],
    nomassu: ['', Validators.required],
    pstnassu: ['', Validators.required],
    prenassu: ['', Validators.required],
    adetassu: [''],
    paetassu: ['CD', Validators.required],
    refeassu: [0],
    assuexist: [''],
    assjtva: [false],
    assumoph: [''],
    genrassu: ['M', Validators.required],

  });

  FormSouscripteur = this._formBuilder.group({

    id_persphysique: [0],
    rccmassu: [''],
    id_profession: ['', Validators.required],
    nifassu: [''],
    avenuassu: ['', Validators.required],
    telassu: ['', Validators.required],
    mailassu: ['', Validators.required],
    provassu: ['', Validators.required],
    adcoassu: ['', Validators.required],
    adqtassu: ['', Validators.required],
    adnuassu: ['', Validators.required],
    desoassu: [''],
    nomassu: ['', Validators.required],
    pstnassu: ['', Validators.required],
    prenassu: ['', Validators.required],
    adetassu: [''],
    paetassu: ['CD', Validators.required],
    refeassu: [0],
    assuexist: [''],
    assjtva: [false],
    assumoph: [''],
    genrassu: ['M', Validators.required],

  });

  constructor(private _formBuilder: FormBuilder, private _snecaService: SnecaService, private config: ConfigSnecaService, private _assure: AssureService, private router: Router,
     private _typeMarc: TypeMarchandiseService, private _ville: VilleService, private _province: ProvinceService, private _profession: ProfessionService,
    private _pays: PaysService, private storage: StorageService, /*private datepipe: DatePipe,*/ private loaderService: LoaderService) {}

  ngOnInit(): void {
    console.log("Bonjour hello")
    this.rowsbien = [];
    this._rowsHisto = [];
    this.idSorti = 0;
    this.paramPolice = new paramModel();
    this.paramPolice.id = 0;
    const user = this.storage.getUser();
    this.userLogin = user;
    this.status=false;
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this._ville.allcollection().subscribe((data) => {
      this.listVilles = data;
    });
    console.log(this.listVilles);

    this._profession.allcollection().subscribe((data) => {
      this.listProfession = data;

    });

    this._province.AllColletions().subscribe((data) => {
      this.listprovince = data;

    });

    this._typeMarc.listTypeMarchandise().subscribe((data) => {
      this.listTypeMarchandise = data;
    });

    this._pays.allcollection().subscribe((data) => {
      this.listPays = data;
    });
  }

  oncharge(id: any) {
    this._ville.collectionVbyprov(id).subscribe((data) => {

      this.listVillebyprov = data;
    })
  }

  /*
  recherch(search: string) {
    this.router.navigate(['/transport2/resultatsearchassu/'+search]);
      }
      */
  tabletest: number = 0;
  _search!: string;
  recherch(search: any) {
    if (search != "") {
      if (trim(trim(trim(trim(search)))).length >= 3) {
        this._assure.assRecherche(search).subscribe((res: any) => {

          if (res.length != 0) {
            this.indiceZone = 1;
            this.ResultatSearch = res;
            this.tabletest = 1;
          } else {
            this.textnotfound = search;
            this.indiceZone = 2;
          }
        });
      } else {
        this.textnotfound = search;
        this.indiceZone = 2;
      }
      this.indiceAffiche = 1;
    }
  }

  onclickNouveau() {
    this.indiceAffiche = 2;
  }

  getpersonneCreate(type: string) {
    this.typeperson = type;
    this.indiceAffiche = '1A';
    this.FormSouscripteur1.get('assumoph')?.setValue(type);
    this.FormSouscripteur.get('assumoph')?.setValue(type);

  }

  onsaveSouscripteur(modelsous: any) {

    if (modelsous.id_persphysique == 0) {
      this._assure.addAssure(modelsous).subscribe({
        next: (res) => {
          if (res.id_persphysique > 0) {
            if (res.reponse == 0) {
              Swal.fire('Contact', 'Opération reussie avec succès!!', 'success');
            } else {
              Swal.fire('Contact', 'Existe déjà', 'warning');
            }
            this.addContact(res);

            this.FormSouscripteur1.get('id_persphysique')?.setValue(0);
            this.FormSouscripteur1.get('rccmassu')?.setValue('');
            this.FormSouscripteur1.get('id_profession')?.setValue('');
            this.FormSouscripteur1.get('nifassu')?.setValue('');
            this.FormSouscripteur1.get('avenuassu')?.setValue('');
            this.FormSouscripteur1.get('telassu')?.setValue('');
            this.FormSouscripteur1.get('mailassu')?.setValue('');
            this.FormSouscripteur1.get('provassu')?.setValue('');
            this.FormSouscripteur1.get('adcoassu')?.setValue('');
            this.FormSouscripteur1.get('adqtassu')?.setValue('');
            this.FormSouscripteur1.get('adnuassu')?.setValue('');
            this.FormSouscripteur1.get('desoassu')?.setValue('');
            this.FormSouscripteur1.get('nomassu')?.setValue('');
            this.FormSouscripteur1.get('pstnassu')?.setValue('');
            this.FormSouscripteur1.get('prenassu')?.setValue('');
            this.FormSouscripteur1.get('adetassu')?.setValue('');
            this.FormSouscripteur1.get('paetassu')?.setValue('CD');
            this.FormSouscripteur1.get('refeassu')?.setValue(0);
            this.FormSouscripteur1.get('assuexist')?.setValue('');
            this.FormSouscripteur1.get('assjtva')?.setValue(false);
            this.FormSouscripteur1.get('genrassu')?.setValue('M');
            this.FormSouscripteur1.get('assumoph')?.setValue('');
          } else {
            Swal.fire('Contact', 'Opération a echoue', 'error');
          }
        },
        error: (err) => {
          Swal.fire('Contact', err, 'error');
        }
      });

    } else {
      this.addContact(modelsous);
    }
  }

  getpersonne(type: string) {
    /* const dialogRef = this.dialog.open(ModalcreationSouscripteurComponent, {
      width: '800px',
      data: { assumoph: type }
    });
    dialogRef.afterClosed().subscribe(result => {

      if (result.id_persphysique == 0) {
        this._assure.addAssure(result).subscribe({
          next: (res) => {
            if (res.id_persphysique > 0) {
              this.addContact(res);
              Swal.fire('Contact', 'Opération reussie avec succès!!', 'success');
            } else {
              Swal.fire('Contact', 'Opération a echoue', 'error');
            }
          },
          error: (err) => {
            Swal.fire('Contact', err, 'error');
          }
        });

      } else {
        this.addContact(result);
      }
    }); */
  }

  addContact(result: any) {
    this.FormSouscripteur.get('id_persphysique')?.setValue(result.id_persphysique);
    this.FormSouscripteur.get('desoassu')?.setValue(result.desoassu);
    this.FormSouscripteur.get('rccmassu')?.setValue(result.rccmassu);
    this.FormSouscripteur.get('nifassu')?.setValue(result.nifassu);
    this.FormSouscripteur.get('assjtva')?.setValue(result.assjtva);
    this.FormSouscripteur.get('nomassu')?.setValue(result.nomassu);
    this.FormSouscripteur.get('pstnassu')?.setValue(result.pstnassu);
    this.FormSouscripteur.get('prenassu')?.setValue(result.prenassu);
    this.FormSouscripteur.get('genrassu')?.setValue(result.genrassu);
    this.FormSouscripteur.get('id_profession')?.setValue(result.id_profession);
    this.FormSouscripteur.get('telassu')?.setValue(result.telassu);
    this.FormSouscripteur.get('mailassu')?.setValue(result.mailassu);
    this.FormSouscripteur.get('avenuassu')?.setValue(result.avenuassu);
    this.FormSouscripteur.get('provassu')?.setValue(result.provassu);
    this.FormSouscripteur.get('adcoassu')?.setValue(result.adcoassu);
    this.FormSouscripteur.get('adqtassu')?.setValue(result.adqtassu);
    this.FormSouscripteur.get('adnuassu')?.setValue(result.adnuassu);
    this.FormSouscripteur.get('adetassu')?.setValue(result.adetassu);
    this.FormSouscripteur.get('paetassu')?.setValue(result.paetassu);
    this.FormSouscripteur.get('refeassu')?.setValue(result.id_persphysique);
    this.FormSouscripteur.get('assumoph')?.setValue(result.assumoph);

    this.afficheSouscript();
    this.getAssEnCours();
    //this.getAssHisto();
  }

  afficheSouscript() {
    this.indiceAffiche = 3;
  }

  getAssEnCours() {
    this.loaderService.show();
    this._snecaService.listBiensAssEnCours(this.FormSouscripteur.value.id_persphysique ?? 0, 1).subscribe({
      next: (res) => {
        this.loaderService.hide();
        this.rowsbien=res;
        this._dataSource = res;
        //this.dataSource.paginator=this.paginator;
       // this.dataSource.sort=this.sort;
        this._listassurance = res;
        if (this.rowsbien.length < 1) {
          this.count = '(' + this.rowsbien.length + ') Dossier En cours...';
        } else {
          this.count = '(' + this.rowsbien.length + ') Dossiers En cours...';
        }
        this.rowsbien.forEach(e => {
          this.numpolice = e.numepoli;
          this.idBien = e.id;
        });
      },
      error: (err) => {
        console.log(err);
      }
    });


  }
  getAssHisto() {
    if(!this.status){
      this.loaderService.show();
    this._snecaService.listBiensAssEnCours(this.FormSouscripteur.value.id_persphysique ?? 0, 4).subscribe({
      next: (res) => {
        this.loaderService.hide();
        this._rowsHisto = res;
        this.dataSource=res;
       // this.dataSource.paginator=this.paginator;
       // this.dataSource.sort=this.sort;
        this.status=true;
      },
      error: (err) => {
        console.log(err);
      }
    });
    }
  }
  onretourTableau() {
    if (this.tabletest = 0) {
      this.indiceAffiche = 2;
    };
    if (this.tabletest = 1) {
      this.indiceAffiche = 1;
    };

  }

  /*addRowBien(item: any) {
    let indexIdRow = this.rowsbien.length + 1
    this.rowsbien.push({
      iddelete : indexIdRow,
      name : item.primenette
    });
  }*/

  onChargementTarif(): void {



  }

  onAddBien() {
    /* const dialogRef = this.dialog.open(ModalGarantieBienComponent, {
      height: '800px',
      width: '1300px',
      data: { assinfo: this.FormSouscripteur.value }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result.length > 0) {
        this.rowsbien = result;
        this._listassurance = result;
        if (this.rowsbien.length < 1) {
          this.count = '(' + this.rowsbien.length + ') Dossier En cours...';
        } else {
          this.count = '(' + this.rowsbien.length + ') Dossiers En cours...';
        }

        this.rowsbien.forEach(e => {
          this.numpolice = e.numepoli;
        });


      }
    }); */
  }

  openmodaldetail(item: any) {
  /*   const dialogRef = this.dialog.open(ModalDetailComponent, {
      width: '400px',
      data: { datail: item }
    }); */
  }

  opendetailbien(item: any, ligne: string) {
    /* const dialogRef = this.dialog.open(ModalGarantieBienComponent, {
      height: '800px',
      width: '1300px',
      data: { assinfo: item }
    });
    // console.log(item);
    dialogRef.afterClosed().subscribe(result => {
      if (result.length > 0) {
        this.rowsbien = result;
        this._listassurance = result;
        if (this.rowsbien.length < 1) {
          this.count = '(' + this.rowsbien.length + ') Dossier En cours...';
        } else {
          this.count = '(' + this.rowsbien.length + ') Dossiers En cours...';
        }

        this.rowsbien.forEach(e => {
          this.numpolice = e.numepoli;
        });


      }
    });
 */
  }

  onPrint(report: any) {
    /*/this.dialog.open(ModalDetailComponent, {
      data: report.contrat,
      width: "70%",
      disableClose: true
    }).afterClosed().subscribe(res => {
      //console.log(`Dialog result: ${res}`);
    });*/
    /* this._snecaService.getReportBien(report.id_assbien).subscribe(
      (data) => {
        this.report = data;
        //alert(data.body.report);
        //printJS({ printable: data.body.report, type: 'pdf', base64: true, showModal: true });
        this.dialog.open(ModalDetailComponent, {
          data: data.body.report,
          width: "70%",
          disableClose: true
        }).afterClosed().subscribe(res => {
          //console.log(`Dialog result: ${res}`);
        });
      }); */
  }
  onQuittance(id: number) {
    /* this._snecaService.getQuittanceAss(id).subscribe(
      (data) => {
        //this.report = data;
        //alert(data.body.report);
        //printJS({ printable: data.body.report, type: 'pdf', base64: true, showModal: true });
        if (data.quitance == null) {
          Swal.fire('Quittance', 'Y a n\'as pas', 'warning');
        } else {
          this.dialog.open(ModalDetailComponent, {
            data: data.quitance,
            width: "70%",
            disableClose: true
          }).afterClosed().subscribe(res => {
            //console.log(`Dialog result: ${res}`);
          });
        }
      }); */
  }
  onPrintCertificat(report: any) {
    //printJS({ printable: report.certificat, type: 'pdf', base64: true, showModal: true });
    /* this.dialog.open(ModalDetailComponent, {
      data: report.certificat,
      width: "70%",
      disableClose: true
    }).afterClosed().subscribe(res => {
      //console.log(`Dialog result: ${res}`);
    }); */
  }
  onEnvoieMail(id: number) {
    this._snecaService.envoieMail(id).subscribe(
      (data: any) => {
        if (data) {
          Swal.fire('Envoie Mail', 'Envoie Certificat avec succès!!', 'success');
        } else {
          Swal.fire('Envoie Mail', 'Envoie Certificat echouée', 'error');
        }
      }
    );
  }
  /*
    onPrint(report: string) {
      printJS({ printable: report, type: 'pdf', base64: true, showModal: true });
    }*/

  functionClic() {
    this.paramPolice = new paramModel();
    this.paramPolice.id = this.idBien;
    this.idSorti = 1;

  }
  ChangeetatForm() {
    this.idSorti = 0;
  }
  openDialog() {
    /* this.dialog.open(PaiementCashComponent, {
      data: this._listassurance,
      width: "25%",
      disableClose: true
    }).afterClosed().subscribe(res => {
      this.getAssEnCours();
      this.getAssHisto();
    }); */
  }
  onExport(param: any) {
    /* let paramId = new Array();
    paramId.push(param.id);
    let valid = new ValidationModel();
    valid.id = paramId;
    valid.etape = 4;
    valid.etapePrecedent = 1;
    //console.log(valid);
    this._snecaService.exportFileAss(valid).subscribe(
      (data) => {
        let dt = this.datepipe.transform(new Date(), 'dd_MM_yyyy')?.toString() || '';
        let fileName = param.denomination + '' + dt + '.xlsx';
        let blob: Blob = data.body as Blob;
        let a = document.createElement('a');
        a.download = fileName;
        a.href = window.URL.createObjectURL(blob);
        a.click();
      }
    ); */
  }
  demandeCertificat(param: any) {
   /*  let paramId = new Array();
    paramId.push(param.id);
    let params = new ValidationModel();
    params.id = paramId;
    params.etape = 4;
    params.etapePrecedent = 4;
    this._snecaService.checkDemandeCertifat(params).subscribe({
      next: (res) => {
        if (res.resultat == 0) {
          //this.checkePaiement = 2;
          this.getAssHisto()
        } else {
          //this.checkePaiement = 3;
          Swal.fire('Certificat', res.details, 'error');
        }
      },
      error: (err) => {
        //console.log(err);
        Swal.fire('Certificat', err.message, 'error');
      }
    }); */
  }
}
