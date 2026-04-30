import { ChangeDetectorRef, Component, NgModule, OnInit } from '@angular/core';
import { IAbout } from '../../core/models/about.model';
import { AboutService } from '../../core/services/about.service';
import { CommonModule, NgClass } from '@angular/common';

@Component({
  selector: 'app-about',
  imports: [ CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements OnInit {
  aboutData!:IAbout
  constructor(private _aboutDataService:AboutService , private _cdr:ChangeDetectorRef){}
ngOnInit(): void {
  this._aboutDataService.getAbout().subscribe((data)=>{
    this.aboutData = data;
    this._cdr.markForCheck();
    console.log(this.aboutData);

  })
}
}
