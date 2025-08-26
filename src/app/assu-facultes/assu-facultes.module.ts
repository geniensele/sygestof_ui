import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormTransport2Component } from './components/form-transport2/form-transport2.component';
import { ReactiveFormsModule } from '@angular/forms';
import { AssuFacultesRoutingModule } from './ass-facultes.routing.module';
import { SearchSouscripComponent } from './components/search-souscrip/search-souscrip.component';



@NgModule({
  declarations: [
  //  FormTransport2Component

    SearchSouscripComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  exports:[
   // FormTransport2Component
  ]
})
export class AssuFacultesModule { }
