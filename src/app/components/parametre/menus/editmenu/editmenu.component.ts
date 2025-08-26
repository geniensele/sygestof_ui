import { Component, OnInit } from '@angular/core';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { menu } from 'src/app/entities/menu';
import { MenuService } from 'src/app/services/menu.service';

@Component({
  selector: 'app-editmenu',
  templateUrl: './editmenu.component.html',
  styleUrls: ['./editmenu.component.scss']
})
export class EditmenuComponent implements OnInit{

  constructor(
    private menuservice : MenuService,
    public modalRef : DynamicDialogRef,
    private dialogconfig : DynamicDialogConfig
  ){}

  menu!: menu

  ngOnInit(): void {
    this.menu= this.dialogconfig.data.datamenu
  }

  edit(){
    this.menuservice.createMenu(this.menu).subscribe(
      (data)=>{
        this.modalRef.close(data)
      })
  }

  annulEdit(){
    this.modalRef.close()
  }

}
