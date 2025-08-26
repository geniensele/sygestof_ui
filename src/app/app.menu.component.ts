import { Component, OnInit } from '@angular/core';
import { AppMainComponent } from './app.main.component';

@Component({
    selector: 'app-menu',
    templateUrl: './app.menu.component.html'
})
export class AppMenuComponent implements OnInit {

    model: any[];
    modelAdmin:any[];

    constructor(public appMain: AppMainComponent) {}

    ngOnInit() {
        this.model = [
            {label: 'Tableau de bord', icon: 'pi pi-home', routerLink: ['/']}, 
            {
                label:'Approvisionement', icon:'pi pi-fw pi-th-large', routerLink:['/listapprovis'],
            },
            {
                label:'Facture', icon:'pi pi-calculator', routerLink:['/listfacture'],
            },
            {
                label:'Client', icon:'pi pi-user', routerLink:['/listclient']
            },
            {
                label:'Articles', icon:'pi pi-fw pi-th-large', routerLink:['/listarticles'],
            },
            {
                label:'Fournisseur', icon:'pi pi-user', routerLink:['/listfsseur'],
               
            },
            {
                label: 'Parametre', icon: 'pi pi-fw pi-cog', routerLink: ['/uikit'],
                items: [
                    {label: 'Utilisateur', icon: 'pi pi-user', routerLink: ['/listutilisateur']},
                    //{label: 'Menu', icon: 'pi pi-bookmark', routerLink: ['/listmenu']},
                    //{label: 'Authentification', icon: 'pi pi-fw pi-id-card', routerLink: ['/listauthentificat']},
                    {label: 'Categorie article', icon: 'pi pi-fw pi-id-card', routerLink: ['/listcategori']},
                    //{label: 'Role', icon: 'pi pi-fw pi-check-square', routerLink: ['/listrole']},
                ]
            },
             
        ];

        
    }
}
