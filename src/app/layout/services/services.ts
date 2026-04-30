import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { IService } from '../../core/models/service.model';
import { ServiceService } from '../../core/services/service.service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-services',
  imports: [RouterLink],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services implements OnInit {
  services!:IService[]
  constructor(private _serviceServices:ServiceService ,private _cbr:ChangeDetectorRef){}
  ngOnInit(): void {
    this._serviceServices.getServices().subscribe((data)=>{
      this.services = data
      this._cbr.markForCheck();
    })
  }
}
