import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { SearchSouscripComponent } from './components/search-souscrip/search-souscrip.component';


const routes:Routes=[
    {path:'', component: SearchSouscripComponent}
]
@NgModule({
    declarations: [
       // SearchSouscripComponent
    ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes)
],
  exports:[
    RouterModule,
   // SearchSouscripComponent
    ]
})
export class AssuFacultesRoutingModule { }
