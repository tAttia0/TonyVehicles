import { Routes } from '@angular/router';
import {
  callbackRouteName,
  detailRouteName,
  homeRouteName,
  idRouteExtName,
  idRouteExtSeperator,
  LoginRouteName,
  vehicleEditRouteName
} from './shared/app-constats/app-router-name';
import { AuthGuardService } from './shared/services/auth-guard.service';

export const routes: Routes = [
  // {
  //   path: blankRouteName,
  //   redirectTo: homeRouteName,
  //   pathMatch: 'full',
  // },
  {
    path: homeRouteName,
    loadComponent: () => import('./pages/home/home.page').then((m) => m.HomePage),
  },
  {
    path: `${detailRouteName}${idRouteExtSeperator}${idRouteExtName}`,
    loadComponent: () => import('./pages/vehicle-details/vehicle-details.page').then((m) => m.VehicleDetailsPage),
  },
  {
    path: callbackRouteName,
    loadComponent: () => import('./pages/call-back/call-back.page').then((m) => m.CallBackPage),
  },
  {
    path: vehicleEditRouteName,
    loadComponent: () => import('./pages/vehicle-edit/vehicle-edit.page').then((m) => m.VehicleEditPage),
    canActivate: [AuthGuardService]
  },
  {
    path: `${vehicleEditRouteName}${idRouteExtSeperator}${idRouteExtName}`,
    loadComponent: () => import('./pages/vehicle-edit/vehicle-edit.page').then((m) => m.VehicleEditPage),
    canActivate: [AuthGuardService]
  },
  {
    path: LoginRouteName,
    loadComponent: () => import('./pages/login/login.page').then(m => m.LoginPage)
  },
  { path: '**', redirectTo: homeRouteName }
];