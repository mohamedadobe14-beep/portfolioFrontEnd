import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { IHome } from '../../core/models/home.model';
import { HomeService } from '../../core/services/home.service';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit{
  homeData!:IHome
  constructor(private _homeService:HomeService , private _cdr:ChangeDetectorRef){}
ngOnInit(): void {
  this._homeService.getHome().subscribe((data)=>{
    this.homeData = data as IHome;
    this._cdr.markForCheck();
  })
}
}
