import { Component, OnInit } from '@angular/core';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { menu_role } from 'src/app/entities/menu_role';
import { MenuRoleService } from 'src/app/services/menu-role.service';
import { AddmenuroleComponent } from '../addmenurole/addmenurole.component';
import { EditmenuroleComponent } from '../editmenurole/editmenurole.component';

@Component({
  selector: 'app-listmenurole',
  templateUrl: './listmenurole.component.html',
  styleUrls: ['./listmenurole.component.scss']
})
export class ListmenuroleComponent implements OnInit{

  constructor(
    private menuroleservice: MenuRoleService,
    private dialogsevice : DialogService
  ){}

  mrole:menu_role[]=[]
  modalRef: DynamicDialogRef

  ngOnInit(): void {
    this.collectmrole()
  }

  collectmrole(){
    this.menuroleservice.collectionMenuRole().subscribe(
      (data)=>{
        this.mrole=data
      })
  }

  openModal(){
    this.modalRef= this.dialogsevice.open(AddmenuroleComponent,{
      width: '500px',
      header: 'Creation'
    })
    this.modalRef.onClose.subscribe(
      ()=>{
        this.collectmrole()
    })
  }

  editModal(datamrole: any){
    this.modalRef= this.dialogsevice.open(EditmenuroleComponent,{
      width: '500px',
      header: 'Modification',
      data: {
        datamrole:datamrole
      }
    })
  }



}
