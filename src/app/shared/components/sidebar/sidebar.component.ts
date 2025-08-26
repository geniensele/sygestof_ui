import { Component, OnInit } from '@angular/core';
import { MenuModel, ProfilMenuModel } from 'src/app/models/AppModels';
import { userLogin } from 'src/app/models/userlogin';
import { MenuService } from 'src/app/services/parametres/menu.service';
import { ConfigsService } from '../../services/config.service';
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {

  userLogin !: userLogin;
  json: any = [];
  menus !: any[];
  menuAssurance: MenuModel[] = [];
  menuPrincipale: MenuModel[] = [];
  menuParam: MenuModel[] = [];
  profilMenu !: ProfilMenuModel[];

  constructor(
    private config: ConfigsService,
    private storage: StorageService,
    private auService: MenuService,
  ) { }

  ngOnInit(): void {

    /*const user = this.storage.getUser();
    this.userLogin = user;
    this.onFiltre(this.userLogin.profil);*/
    this.getCollection();

    /*this.config.getJson().subscribe(
      (data) => {
        this.json = data;
        this.menus = this.json.Menus;
        this.menus = this.menus.filter(menu => menu.statut == 1);
        this.profilMenu = this.json.ProfilMenu;
        this.profilMenu = this.userLogin.profil == 1 ? this.profilMenu : this.profilMenu.filter(profil => profil.codeprofil == this.userLogin.profil);
        this.menus = this.userLogin.profil == 1 ? this.menus : this.menus.filter(menu => this.profilMenu.some(row => row.codemenu === menu.codeMenu));
        this.menuAssurance = this.menus.filter(menu => menu.niveau == 1);
        this.menuPrincipale = this.menus.filter(menu => menu.niveau == 2);
        this.menuParam = this.menus.filter(menu => menu.niveau == 3);
      }
    );*/

  }

  /*onFiltre(codeprofile: any) {
    this.auService.profilMenus(codeprofile).subscribe(
      (data: any) => {
        this.profilMenu = data;
        console.log(this.profilMenu);
      },
      (error) => {

      }
    );
  }*/

  getCollection() {
    this.auService.AllColletions().subscribe(
      (data: any) => {
        this.menus = data;
        //this.menus = this.menus.filter(menu => menu.status == 1);
        //this.profilMenu = this.json.ProfilMenu;
        //this.profilMenu = this.userLogin.profil == 1 ? this.profilMenu : this.profilMenu.filter(profil => profil.codeprofil == this.userLogin.profil);
        //this.menus = this.userLogin.profil == 1 ? this.menus : this.menus.filter(menu => this.profilMenu.some(row => row.codemenu === menu.codeMenu));
        this.menuAssurance = this.menus.filter(menu => menu.niveau == 1);
        this.menuPrincipale = this.menus.filter(menu => menu.niveau == 2);
        this.menuParam = this.menus.filter(menu => menu.niveau == 3);
      },
      (error) => {

      }
    );
  }

  onRoutes(route: any): String {
    return route;
  }

}
