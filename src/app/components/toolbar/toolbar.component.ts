import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IonButton, IonButtons, IonLabel, IonProgressBar, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { C_APP_NAME, C_CALL_BACK, C_TONY_NAME, C_TONY_NO } from 'src/app/shared/app-constats';
import { callbackRouteName, vehicleEditRouteName } from 'src/app/shared/app-router-name';

@Component({
  selector: 'app-toolbar',
  standalone: true,
  templateUrl: './toolbar.component.html',
  styleUrls: ['./toolbar.component.scss'],
  imports: [IonLabel,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonLabel,
    IonProgressBar]
})
export class ToolbarComponent implements OnInit {


  carEditClick() {
    this.router.navigate([vehicleEditRouteName]);
  }
  AppName = C_APP_NAME
  TonyNo = C_TONY_NO
  TonyName = C_TONY_NAME
  CallBack = C_CALL_BACK

  router = inject(Router)

  callBackClick() {
    this.router.navigate([callbackRouteName])
  }

  ngOnInit() { }

}
