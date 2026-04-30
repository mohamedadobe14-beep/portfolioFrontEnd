import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IService } from '../models/service.model';

@Injectable({
  providedIn: 'root',
})
export class ServiceService {
  private URL = "http://localhost:3000/api/service";
  constructor(private _http:HttpClient){}
  getServices(){
    return this._http.get<IService[]>(this.URL)
  }

}
