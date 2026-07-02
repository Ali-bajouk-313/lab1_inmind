import { Routes } from '@angular/router';

import { HomeComponent } from  './features/home/home';
import { AboutComponent } from './features/about/about';
import { ProjectComponent } from "./features/project/project"


export const routes: Routes = [
  {
    path: '',
    redirectTo: 'profile',
    pathMatch: 'full'
  },
  {
    path: 'profile',
    component: HomeComponent
  },
  {
    path: 'about',
    component: AboutComponent
  },
  {
    path: 'projects',
    component: ProjectComponent
  },
  {
    path: '**',
    redirectTo: 'profile'
  }
];