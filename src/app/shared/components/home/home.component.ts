import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { userLogin } from 'src/app/models/userlogin';
import { ConfigsService } from '../../services/config.service';
import { StorageService } from '../../services/storage.service';
import { MenuService } from 'src/app/services/parametres/menu.service';
import { ProfilMenuModel } from 'src/app/models/AppModels';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  json: any = [];
  menuHome !: any[];
  userLogin !: userLogin;
  profilMenu !: ProfilMenuModel[];

  constructor(
    private config: ConfigsService,
    private storage: StorageService,
    private auService: MenuService,
    private router: Router
  ) { }

  ngOnInit(): void {

    const user = this.storage.getUser();
    this.userLogin = user;

    if (this.userLogin.profil == 5) {
      this.router.navigate(['/certificat']);

    } else {

      this.onFiltre(this.userLogin.profil);

      /*this.config.getJson().subscribe(
        (data) => {
          this.json = data;
          this.menuHome = this.json.Menus;
          this.menuHome = this.menuHome.filter(menu => menu.niveau == 1);
        }
      );*/

    }

  }

  onFiltre(codeprofile: any) {
    this.auService.profilMenus(codeprofile).subscribe(
      (data: any) => {
        this.profilMenu = data;

        this.auService.Colletions(0, 100).subscribe(
          (data: any) => {
            this.menuHome = data.content;
            this.menuHome = this.menuHome.filter(menu => menu.niveau == 1 && menu.status == 1);this.profilMenu = this.userLogin.profil == 1 ? this.profilMenu : this.profilMenu.filter(profil => profil.codeprofil == this.userLogin.profil);
            this.menuHome = this.userLogin.profil == 1 ? this.menuHome : this.menuHome.filter(menu => this.profilMenu.some(row => row.codemenu === menu.codeMenu));
          },
          (error) => {
  
          }
        );
      },
      (error) => {

      }
    );
  }


  onRoutes(route: any): String {
    return route;
  }

}
