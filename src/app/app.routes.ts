import { Routes } from '@angular/router';
import { blankRouteName, callbackRouteName, cardetailsRouteName, carEditRouteName, detailRouteName, homeRouteName } from './shared/app-router-name';

export const routes: Routes = [
  {
    path: blankRouteName,
    redirectTo: homeRouteName,
    pathMatch: 'full',
  },
  {
    path: homeRouteName,
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: detailRouteName,
    loadComponent: () => import('./pages/car-details/car-details.page').then((m) => m.CarDetailsPage),
  },
  {
    path: cardetailsRouteName,
    loadComponent: () => import('./pages/car-details/car-details.page').then( m => m.CarDetailsPage)
  },
  {
    path: callbackRouteName,
    loadComponent: () => import('./pages/call-back/call-back.page').then( m => m.CallBackPage)
  },   {
    path: carEditRouteName,
    loadComponent: () => import('./pages/car-edit/car-edit.page').then( m => m.CarEditPage)
  }
 
];
