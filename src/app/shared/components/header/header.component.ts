import { Component, OnInit } from '@angular/core';
//import { userLogin } from 'src/app/models/userlogin';
import { StorageService } from '../../services/storage.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

  //userLogin !: userLogin;

  constructor(
    private storage: StorageService,
    private router: Router
  ) { }

  ngOnInit(): void {

    const user = this.storage.getUser();
   // this.userLogin = user;

  }

  onRoutes() {
   // this.router.navigate(['/ultilisateur/detail/' + this.userLogin.username]);
  }

  reloadPage() {
    window.location.reload();
  }

  onLogout() {
    this.storage.signeOut();
    this.reloadPage();
  }

}
