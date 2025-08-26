import {RouterModule} from '@angular/router';
import {NgModule} from '@angular/core';
import {AppMainComponent} from './app.main.component';
import {AppNotfoundComponent} from './pages/app.notfound.component';
import {AppErrorComponent} from './pages/app.error.component';
import {AppAccessdeniedComponent} from './pages/app.accessdenied.component';
import { ListarticlesComponent } from './components/parametre/articles/listarticles/listarticles.component';
import { ListapprovisionComponent } from './components/parametre/approvisionement/listapprovision/listapprovision.component';
import { ListfournisseurComponent } from './components/parametre/fournisseurs/listfournisseur/listfournisseur.component';
import { ListcategorieComponent } from './components/parametre/categorie/listcategorie/listcategorie.component';
import { ListmenuComponent } from './components/parametre/menus/listmenu/listmenu.component';
import { AddapprovisionComponent } from './components/parametre/approvisionement/addapprovision/addapprovision.component';
import { ListroleComponent } from './components/parametre/roles/listrole/listrole.component';
import { ListutilisateurComponent } from './components/parametre/utilisateur/listutilisateur/listutilisateur.component';
import { ListauthentificatComponent } from './components/parametre/authentification/listauthentificat/listauthentificat.component';
import { ListclientComponent } from './components/parametre/clients/listclient/listclient.component';
import { ListfactureComponent } from './components/parametre/facture/listfacture/listfacture.component';
import { LoginComponent } from './pages/login/login.component';

@NgModule({
    imports: [
       RouterModule.forRoot([
  // Redirection par défaut vers la page de login
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Page de login indépendante
  { path: 'login', component: LoginComponent },

  // Layout principal (après login)
  {
    path: '', component: AppMainComponent,
    children: [
      { path: 'listarticles', component: ListarticlesComponent },
      { path: 'listapprovis', component: ListapprovisionComponent },
      { path: 'listfsseur', component: ListfournisseurComponent },
      { path: 'listcategori', component: ListcategorieComponent },
      { path: 'listmenu', component: ListmenuComponent },
      { path: 'addapprov', component: AddapprovisionComponent },
      { path: 'listrole', component: ListroleComponent },
      { path: 'listutilisateur', component: ListutilisateurComponent },
      { path: 'listauthentificat', component: ListauthentificatComponent },
      { path: 'listclient', component: ListclientComponent },
      { path: 'listfacture', component: ListfactureComponent },
      {
        path: 'assu-Faculte',
        loadChildren: () =>
          import('./assu-facultes/ass-facultes.routing.module').then(m => m.AssuFacultesRoutingModule)
      }
    ]
  },

  // Pages d'erreur
  { path: 'error', component: AppErrorComponent },
  { path: 'access', component: AppAccessdeniedComponent },
  { path: 'notfound', component: AppNotfoundComponent },

])
],
    exports: [RouterModule]
})
export class AppRoutingModule {
}
