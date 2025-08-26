import { Component, OnInit } from '@angular/core';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { role } from 'src/app/entities/roles';
import { RolesService } from 'src/app/services/roles.service';

@Component({
  selector: 'app-editrole',
  templateUrl: './editrole.component.html',
  styleUrls: ['./editrole.component.scss']
})
export class EditroleComponent implements OnInit{

  constructor(
    private roleservice: RolesService,
    public modalRef : DynamicDialogRef,
    private dialogconfig: DynamicDialogConfig
  ){}

  roles!:role

  ngOnInit(): void {
    this.roles= this.dialogconfig.data.datarole
  }

  edit(){
    this.roleservice.updateRoles(this.roles).subscribe(
      (data)=>{
        this.modalRef.close(data)
      })
  }

  annulEdit(){
    this.modalRef.close()
  }

}
