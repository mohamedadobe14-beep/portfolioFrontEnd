import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IAbout } from '../models/about.model';

@Injectable({
  providedIn: 'root',
})
export class AboutService {
  private URL = "http://localhost:3000/api/about";
  constructor(private _http:HttpClient){}
  getAbout(){
    return this._http.get<IAbout>(this.URL);
  }
}
