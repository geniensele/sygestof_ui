import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { authentificat } from 'src/app/entities/authentificat';
import { utilisateur } from 'src/app/entities/utilisateur';
import { AuthentificatService } from 'src/app/services/authentificat.service';
import { UtilisateurService } from 'src/app/services/utilisateur.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit{

  constructor(
    private utiisatService : UtilisateurService,
    private authService : AuthentificatService,
    private router : Router
  ){}

  utilisateur!: any;
  authentic!: authentificat;

  ngOnInit(): void {
  }

/*    create(form: NgForm){
    this.utilisateur= form.value;
    this.utiisatService.createUtil(this.utilisateur).subscribe(
      (data)=>{
        console.log("Enregistré : "+this.utilisateur);
      })

      form.reset();
      this.onLogin();
  }  */

  onLogin(){
    this.router.navigate(['/listarticles']).then(success => {
  console.log('Navigation success:', success);
});

  }


create(form: NgForm) {
  if (form.valid) {
    console.log('Data envoyée au backend :', form.value);
    // Traite les données du formulaire ici
      this.utiisatService.insertUtil(this.utilisateur).subscribe(
    (data) => {
      //console.log("Enregistré :", this.utilisateur);
      form.reset();
      this.onLogin();
    }
  );
    console.log('Formulaire valide:', form.value);
  } else {
    // Marque tous les champs comme touchés pour afficher les erreurs
    Object.values(form.controls).forEach(control => {
      control.markAsTouched();
    });
    console.log('Formulaire invalide.');
  }
}



}
