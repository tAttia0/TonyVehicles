import { Injectable } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { LoginRouteName } from '../app-constats/app-router-name';

@Injectable({
  providedIn: 'root'
})
export class AuthGuardService implements CanActivate {
  constructor(private afAuth: AngularFireAuth, private router: Router) {}

  async canActivate(): Promise<boolean | UrlTree> {
    const user = await this.afAuth.currentUser;
    if (user) {
      return true;
    } else {
      this.router.navigate([LoginRouteName]);
      return false;
    }
  }
}