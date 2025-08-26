import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { role } from 'src/app/entities/roles';
import { RolesService } from 'src/app/services/roles.service';

@Component({
  selector: 'app-addrole',
  templateUrl: './addrole.component.html',
  styleUrls: ['./addrole.component.scss']
})
export class AddroleComponent implements OnInit{

  constructor(
    private roleservice: RolesService,
    public modalRef: DynamicDialogRef,
  ){}

  roles !: role

  ngOnInit(): void {
  }

  create(form: NgForm){
     this.roles= form.value
     this.roleservice.createRoles(this.roles).subscribe(
      (data)=>{
        console.log(data);
        
        this.modalRef.close(data)
      })
      form.reset()
  }

}
