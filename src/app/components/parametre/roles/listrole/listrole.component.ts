import { Component, OnInit } from '@angular/core';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { role } from 'src/app/entities/roles';
import { RolesService } from 'src/app/services/roles.service';
import { AddroleComponent } from '../addrole/addrole.component';
import { EditroleComponent } from '../editrole/editrole.component';

@Component({
  selector: 'app-listrole',
  templateUrl: './listrole.component.html',
  styleUrls: ['./listrole.component.scss']
})
export class ListroleComponent implements OnInit{

  constructor(
    private roleservice : RolesService,
    private dialogservice : DialogService
  ){}

  roles : role[]=[]
  modalRef!: DynamicDialogRef
  
  ngOnInit(): void {
    this.collectRole()
  }

  collectRole(){
    this.roleservice.collectionRoles().subscribe(
      (data)=>{
        this.roles= data
      })
  }

  openModal(){
    this.modalRef= this.dialogservice.open(AddroleComponent,{
      header : "Ajouter role",
      width : "500px"
    })
    this.modalRef.onClose.subscribe(
      ()=>{
        this.collectRole()
      })
    }

    modalEdit(datarole: any){
      this.modalRef= this.dialogservice.open(EditroleComponent,{
        width : "500px",
        header: "Modifier role",
        data : {
          datarole:datarole
        }
      })
    }

    etatDroit(role: any){
      this.roleservice.etatdroit(role.idrole).subscribe(
        (data)=>{
          console.log(data);
           role.droit = data.droit;
        })
    }

}
