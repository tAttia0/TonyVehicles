import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonButton, IonContent, IonHeader, IonInput, IonItem, IonLabel, IonList, IonListHeader } from '@ionic/angular/standalone';
import { C_AGREE_SUBMIT, C_CALLBACK_AGREEMENT, C_WE_WILL_CALL_YOU_BACK } from 'src/app/shared/app-constats';
import { ToolbarComponent } from "../../components/toolbar/toolbar.component";

//https://www.npmjs.com/package/libphonenumber-js
import { isValidPhoneNumber,parsePhoneNumberFromString as parsePhoneNumber } from 'libphonenumber-js';
import { Router } from '@angular/router';
import { homeRouteName } from 'src/app/shared/app-router-name';



@Component({
  selector: 'app-call-back',
  templateUrl: './call-back.page.html',
  styleUrls: ['./call-back.page.scss'],
  standalone: true,
  imports: [IonButton, IonInput, IonLabel, IonListHeader, IonList, IonItem, IonContent, IonHeader, CommonModule, FormsModule, ToolbarComponent]
})
export class CallBackPage {  
  callbackAgreement = C_CALLBACK_AGREEMENT
  weWillCallYouBack = C_WE_WILL_CALL_YOU_BACK
  agreeSubmit = C_AGREE_SUBMIT

  router = inject(Router)
  
  onSubmitClick(phoneNo: any) {
    console.log(isValidPhoneNumber(phoneNo, 'US'))
    this.router.navigate([homeRouteName])

  }

  onBlur(inputPhoneNo: IonInput) {
    const phoneNumber = parsePhoneNumber(inputPhoneNo.value + "","US")?.formatNational()
    inputPhoneNo.value = phoneNumber
  }
}
