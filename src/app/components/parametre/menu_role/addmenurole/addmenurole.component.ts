import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { menu_role } from 'src/app/entities/menu_role';
import { MenuRoleService } from 'src/app/services/menu-role.service';

@Component({
  selector: 'app-addmenurole',
  templateUrl: './addmenurole.component.html',
  styleUrls: ['./addmenurole.component.scss']
})
export class AddmenuroleComponent implements OnInit{

  constructor(
    private mroleservice: MenuRoleService,
    public modalRef: DynamicDialogRef,
  ){}

  mrole!: menu_role

  ngOnInit(): void {
  }

  create(form: NgForm){
    this.mrole= form.value
    this.mroleservice.createMenuRole(this.mrole).subscribe(
      ()=>{
        this.modalRef.close()
      })
      form.reset()
  }



}
