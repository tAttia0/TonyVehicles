// auth-guard.service.ts
import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { LoginRouteName } from '../app-constats/app-router-name';
import { LoginStateService } from './login-state.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuardService implements CanActivate {
  constructor(private router: Router, private loginStateService: LoginStateService) { }

  async canActivate(): Promise<boolean | UrlTree> {
    const isLoggedIn = await this.loginStateService.getLoginState();
    if (!isLoggedIn) {
      return this.router.parseUrl(LoginRouteName);
    }
    return true;
  }
}