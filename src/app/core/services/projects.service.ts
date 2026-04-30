import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IProject } from '../models/projects,nodel';

@Injectable({
  providedIn: 'root',
})
export class ProjectsService {
  private URL = "http://localhost:3000/api/project";
  constructor(private _http:HttpClient){}
  getProjects(){
    return this._http.get<IProject[]>(this.URL);
  }
}
