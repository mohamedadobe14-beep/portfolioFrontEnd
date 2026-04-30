import { Routes } from '@angular/router';
import { Home } from './layout/home/home';
import { Layout } from './layout/layout';
import { About } from './layout/about/about';
import { Contact } from './layout/contact/contact';
import { Projects } from './layout/projects/projects';
import { Services } from './layout/services/services';

export const routes: Routes = [
  {path:'',component:Layout, children:[
        {path:"" , redirectTo:"home",pathMatch:"full"},
        {path:"home",component:Home},
        {path:"about" , component:About},
        {path:"contact" , component:Contact},
        {path:"projects" , component:Projects},
        {path:"services" , component:Services},

      ]},
];
