import { Component, OnInit } from '@angular/core';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { menu } from 'src/app/entities/menu';
import { MenuService } from 'src/app/services/menu.service';
import { AddmenuComponent } from '../addmenu/addmenu.component';
import { EditmenuComponent } from '../editmenu/editmenu.component';

@Component({
  selector: 'app-listmenu',
  templateUrl: './listmenu.component.html',
  styleUrls: ['./listmenu.component.scss']
})
export class ListmenuComponent implements OnInit{

  constructor(
    private menuservice: MenuService,
    private dialogservice: DialogService,
  ){}

  menu: menu[]= []
  modalRef : DynamicDialogRef

  ngOnInit(): void {
    this.collectmenu()
  }

  collectmenu(){
    this.menuservice.collectionMenu().subscribe(
      (data)=>{
        this.menu=data
      }
    )
  }

  openModal(){
    this.modalRef=this.dialogservice.open(AddmenuComponent,{
      width: "500px",
      header: "Ajouter menu"
    })
    this.modalRef.onClose.subscribe(
      ()=>{
        this.collectmenu()
      }
    )
  }

  modalEdit(datamenu: any){
    this.modalRef= this.dialogservice.open(EditmenuComponent,{
      width:"500px",
      header: "modifier menu",
      data:{
        datamenu : datamenu
      }
    })
  }

}
