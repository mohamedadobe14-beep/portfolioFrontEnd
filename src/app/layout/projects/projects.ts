import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { IProject } from '../../core/models/projects,nodel';
import { ProjectsService } from '../../core/services/projects.service';

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects implements OnInit {
  projects!:IProject[]
  constructor(private _projectService:ProjectsService , private _cdr:ChangeDetectorRef){}
  ngOnInit(): void {
    this._projectService.getProjects().subscribe((data)=>{
      this.projects = data;
      this._cdr.markForCheck();
    })
  }
}
