import { Component, Input, OnInit, Output } from '@angular/core';
import * as printJS from 'print-js';
import { facturmodel } from 'src/app/models/factureModel';
import { paramodel } from 'src/app/models/paramodel';
import { DetailFactureService } from 'src/app/services/detail-facture.service';

@Component({
  selector: 'app-listdetfacture',
  templateUrl: './listdetfacture.component.html',
  styleUrls: ['./listdetfacture.component.scss']
})
export class ListdetfactureComponent implements OnInit{

  constructor(
    private detfactServ : DetailFactureService
  ){}

  ngOnChanges() {
    this.ngOnInit();
  }

  @Input() param !: paramodel
  detFactur: facturmodel[]=[]

  ngOnInit(): void {
    //this.collectDetFact()
    this.collectdetFactby()
  }

  collectDetFact(){
    this.detfactServ.collectionDetFact().subscribe(
      (data)=>{
        this.detFactur = data;
      })
  }

  collectdetFactby(){
    console.log(this.param.idfacture);
    this.detfactServ.collectDetFactBy(this.param.idfacture).subscribe(
      (data)=>{
        console.log(this.param.montanttotal);
        this.detFactur=data;
      })
  }

   impressFact(){
    this.detfactServ.impressionDetFactBy(this.param.idfacture).subscribe(
      (data)=>{
        printJS({printable: data.report, type: 'pdf', base64: true, showModal:true});
      })
}



  deletDetFact(iddetfacture:any){
    this.detFactur= this.detFactur.filter( item=>
      item.iddetfacture!== iddetfacture)
    this.detfactServ.deleteDetFact(iddetfacture).subscribe(
      ()=>{
      }
    )}

}
