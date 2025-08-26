import { Component, OnInit } from '@angular/core';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { menu_role } from 'src/app/entities/menu_role';
import { MenuRoleService } from 'src/app/services/menu-role.service';

@Component({
  selector: 'app-editmenurole',
  templateUrl: './editmenurole.component.html',
  styleUrls: ['./editmenurole.component.scss']
})
export class EditmenuroleComponent implements OnInit{

  constructor(
    private mroleservice : MenuRoleService,
    public modalRef : DynamicDialogRef,
    public dialogconfig: DynamicDialogConfig
  ){}

  mrole!: menu_role

  ngOnInit(): void {
    this.mrole= this.dialogconfig.data.datamrole
  }

  edit(){
    this.mroleservice.updateMenuRole(this.mrole).subscribe(
      (data)=>{
        this.modalRef.close()
      })
  }

}
