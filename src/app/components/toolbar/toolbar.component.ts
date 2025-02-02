import { Component, inject, OnInit } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { Router } from '@angular/router';
import { IonButton, IonButtons, IonIcon, IonLabel, IonProgressBar, IonToolbar } from '@ionic/angular/standalone';
import { C_APP_NAME, C_CALL_BACK, C_EDIT, C_SIGN_IN, C_SIGN_OUT, C_TONY_NAME, C_TONY_NO } from 'src/app/shared/app-constats/app-constats';
import { callbackRouteName, LoginRouteName, vehicleEditRouteName } from 'src/app/shared/app-constats/app-router-name';
import { SVG_CALLBACK, SVG_SIGNIN } from 'src/app/shared/app-constats/app-svg';
import { LoginStateService } from 'src/app/shared/services/login-state.service';

@Component({
  selector: 'app-toolbar',
  standalone: true,
  templateUrl: './toolbar.component.html',
  styleUrls: ['./toolbar.component.scss'],
  imports: [IonLabel,
    IonIcon,
    IonToolbar,
    IonButtons,
    IonButton,
    IonLabel,
    IonProgressBar]
})
export class ToolbarComponent implements OnInit {

  AppName = C_APP_NAME
  TonyNo = C_TONY_NO
  TonyName = C_TONY_NAME
  CallBack = C_CALL_BACK
  SignIn = C_SIGN_IN
  SignOut = C_SIGN_OUT
  Edit = C_EDIT

  SvgCallback = SVG_CALLBACK
  SvgSignin = SVG_SIGNIN
  isLoggedIn: boolean = false;

  router = inject(Router)
  afAuth = inject(AngularFireAuth)
  loginStateService = inject(LoginStateService);

  ngOnInit(): void {
    this.checkLoginStatus();
  }

  checkLoginStatus(): void {
    this.loginStateService.isLoggedIn$.subscribe((isLoggedIn) => {
      this.isLoggedIn = isLoggedIn;
    });
  }

  carEditClick() {
    this.router.navigate([vehicleEditRouteName]);
  }

  callBackClick() {
    this.router.navigate([callbackRouteName])
  }

  SignInClick() {
    this.router.navigate([LoginRouteName]);
  }

  SignOutClick(): void {

    this.loginStateService.SignOut()
  }
}
