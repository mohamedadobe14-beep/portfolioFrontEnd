import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IHome } from '../models/home.model';

@Injectable({
  providedIn: 'root',
})
export class HomeService {
  private URL = "http://localhost:3000/api/home";
  constructor ( private _http:HttpClient){}

  getHome(){
    return this._http.get<IHome>(this.URL);
  }

}
