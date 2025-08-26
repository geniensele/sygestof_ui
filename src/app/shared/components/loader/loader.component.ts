import { Component, OnInit } from '@angular/core';
import { LoaderService } from '../../services/loader.service';

@Component({
  selector: 'app-loader',
  templateUrl: './loader.component.html',
  styleUrls: ['./loader.component.css']
})
export class LoaderComponent implements OnInit {

  loader = true;
  constructor(private loaderService: LoaderService) { 
    this.loaderService.visibility.subscribe(res=> {
      this.loader = res;
    });
  }

  ngOnInit(): void {
  }

}
