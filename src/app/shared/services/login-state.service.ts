import { Injectable } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { Router } from '@angular/router';
import { AuthProvider } from 'firebase/auth';
import { ToastrService } from 'ngx-toastr';
import { BehaviorSubject, firstValueFrom } from 'rxjs';
import { ERR_AUTH, MSG_LOGIN_SUCCESS } from '../app-constats/app-message';
import { homeRouteName, LoginRouteName } from '../app-constats/app-router-name';

@Injectable({
  providedIn: 'root'
})
export class LoginStateService {
  private isLoggedInSubject = new BehaviorSubject(false);
  isLoggedIn$ = this.isLoggedInSubject.asObservable();
  private loginStateInitialized = false;
  private loginStateInitializedPromise: Promise<void>;

  constructor(private afAuth: AngularFireAuth, private router: Router, private alertService: ToastrService) {
    this.loginStateInitializedPromise = this.initLoginState();
  }

  setLoggedIn(isLoggedIn: boolean) {
    this.isLoggedInSubject.next(isLoggedIn);
  }

  async initLoginState(): Promise<void> {
    const user = await firstValueFrom(this.afAuth.authState);
    if (user) {
      this.isLoggedInSubject.next(true);
    } else {
      this.isLoggedInSubject.next(false);
    }
    this.loginStateInitialized = true;
  }

  async getLoginState(): Promise<boolean> {
    await this.loginStateInitializedPromise;
    return await firstValueFrom(this.isLoggedIn$);
  }

  async loginWithProvider(provider: AuthProvider): Promise<void> {
    try {      
      const result = await this.afAuth.signInWithPopup(provider);
      if (result.user) {
        const token = await result.user.getIdTokenResult();
        this.setLoggedIn(true);
        this.alertService.success(MSG_LOGIN_SUCCESS)
        this.router.navigate([homeRouteName]);
      } else {
        this.setLoggedIn(false);
        this.alertService.success(ERR_AUTH)
      }
    } catch (error: any) {
      this.setLoggedIn(false);
      this.alertService.error(error.message);
    }
  }

  SignOut(): void {
    this.afAuth.signOut().then(() => {
      this.setLoggedIn(false)
      this.router.navigate([LoginRouteName]);
    });
  }
  
}