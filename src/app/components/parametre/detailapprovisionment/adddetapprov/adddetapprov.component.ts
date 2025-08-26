import { Component, OnInit } from '@angular/core';
import { detailapprov } from 'src/app/entities/detailapprov';
import { DetailApprovService } from 'src/app/services/detail-approv.service';

@Component({
  selector: 'app-adddetapprov',
  templateUrl: './adddetapprov.component.html',
  styleUrls: ['./adddetapprov.component.scss']
})
export class AdddetapprovComponent implements OnInit{

  constructor(
    private detapprovService: DetailApprovService
  ){}

  detapprov!:detailapprov

  ngOnInit(): void {
  }

}
