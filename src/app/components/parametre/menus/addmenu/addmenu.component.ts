import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { menu } from 'src/app/entities/menu';
import { MenuService } from 'src/app/services/menu.service';

@Component({
  selector: 'app-addmenu',
  templateUrl: './addmenu.component.html',
  styleUrls: ['./addmenu.component.scss']
})
export class AddmenuComponent implements OnInit{

  constructor(
    private menuservice: MenuService,
    public modalRef : DynamicDialogRef
  ){}

  menu!: menu


  ngOnInit(): void {
  }

  create(form: NgForm){
    this.menu= form.value
    this.menuservice.createMenu(this.menu).subscribe(
      (data)=>{
        this.modalRef.close(data)
      })
      form.reset()
  }

}
