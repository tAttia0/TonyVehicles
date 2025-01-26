import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { IonButton, IonButtons, IonIcon, IonLabel, IonProgressBar, IonToolbar } from '@ionic/angular/standalone';
import { C_APP_NAME, C_CALL_BACK, C_EDIT, C_SIGN_IN, C_TONY_NAME, C_TONY_NO } from 'src/app/shared/app-constats/app-constats';
import { callbackRouteName, LoginRouteName, vehicleEditRouteName } from 'src/app/shared/app-constats/app-router-name';
import { SVG_CALLBACK, SVG_SIGNIN } from 'src/app/shared/app-constats/app-svg';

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
export class ToolbarComponent {
  AppName = C_APP_NAME
  TonyNo = C_TONY_NO
  TonyName = C_TONY_NAME
  CallBack = C_CALL_BACK
  SignIn = C_SIGN_IN
  Edit = C_EDIT

  SvgCallback = SVG_CALLBACK
  SvgSignin = SVG_SIGNIN
  
  router = inject(Router)

  carEditClick() {
    this.router.navigate([vehicleEditRouteName]);
  }

  callBackClick() {
    this.router.navigate([callbackRouteName])
  }

  SignInClick() {
    this.router.navigate([LoginRouteName]);
  }


}
