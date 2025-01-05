import { Routes } from '@angular/router';
import { blankRouteName, callbackRouteName, detailRouteName, homeRouteName, idRouteExtName, idRouteExtSeperator, vehicleEditRouteName } from './shared/app-router-name';

export const routes: Routes = [
  {
    path: blankRouteName,
    redirectTo: homeRouteName,
    pathMatch: 'full',
  },
  {
    path: homeRouteName,
    loadComponent: () => import('./pages/home/home.page').then((m) => m.HomePage),

  },
  {
    path: detailRouteName + idRouteExtSeperator +  idRouteExtName,
    loadComponent: () => import('./pages/vehicle-details/vehicle-details.page').then((m) => m.VehicleDetailsPage),
  },

  {
    path: callbackRouteName,
    loadComponent: () => import('./pages/call-back/call-back.page').then(m => m.CallBackPage)
  }, {
    path: vehicleEditRouteName,
    loadComponent: () => import('./pages/vehicle-edit/vehicle-edit.page').then(m => m.VehicleEditPage)
  },

];
