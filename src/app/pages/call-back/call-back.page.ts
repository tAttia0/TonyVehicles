import { CommonModule, formatDate } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonButton, IonContent, IonHeader, IonInput, IonItem, IonLabel, IonList, IonListHeader } from '@ionic/angular/standalone';
import { C_AGREE_SUBMIT, C_CALLBACK_AGREEMENT, C_NOTE, C_PHONE_NUMBER, C_WE_WILL_CALL_YOU_BACK, C_ENTER_YOUR_NAME as C_YOUR_NAME } from 'src/app/shared/app-constats/app-constats';
import { ToolbarComponent } from "../../components/toolbar/toolbar.component";

//https://www.npmjs.com/package/libphonenumber-js
import { Router } from '@angular/router';
import { isValidPhoneNumber, parsePhoneNumberFromString as parsePhoneNumber } from 'libphonenumber-js';
import { ERR_ENTER_YOUR_NAME, ERR_PHONE_NUMBER_1, ERR_PHONE_NUMBER_2 } from 'src/app/shared/app-constats/app-message';
import { homeRouteName } from 'src/app/shared/app-constats/app-router-name';
import { CallbackModel } from 'src/app/shared/db-models/callback-model';
import { AlertService } from 'src/app/shared/services/alert.service';
import { CallbackService } from 'src/app/shared/services/callback.service';



@Component({
  selector: 'app-call-back',
  templateUrl: './call-back.page.html',
  styleUrls: ['./call-back.page.scss'],
  standalone: true,
  imports: [IonButton, IonInput, IonLabel, IonListHeader, IonList,
    IonItem, IonContent, IonHeader, CommonModule, FormsModule, ToolbarComponent
  ]
})
export class CallBackPage {
  callbackAgreement = C_CALLBACK_AGREEMENT
  weWillCallYouBack = C_WE_WILL_CALL_YOU_BACK
  agreeSubmit = C_AGREE_SUBMIT
  YourName = C_YOUR_NAME
  c_note = C_NOTE
  PhoneNumber = C_PHONE_NUMBER

  callbackitem: CallbackModel = {} as CallbackModel

  constructor(private service: CallbackService, private router: Router, private alertService: AlertService) { }

  validFields(): boolean {

    if (!this.callbackitem.customerName?.trim()) {
      this.alertService.toastError(ERR_ENTER_YOUR_NAME)
      return false
    }

    if (!this.callbackitem.customerPhoneNumber?.trim()) {
      this.alertService.toastError(ERR_PHONE_NUMBER_1)
      return false
    }

    if (!isValidPhoneNumber(this.callbackitem.customerPhoneNumber, 'US')) {
      this.alertService.toastError(ERR_PHONE_NUMBER_2)
      return false
    }


    return true
  }

  onSubmitClick() {
    if (!this.validFields()) return;
    this.callbackitem.timeStamp = formatDate(Date(), 'dd-MMM-yyyy hh:mm a', 'en-US')
    this.service.addUpdateItem(this.callbackitem.timeStamp, this.callbackitem)

    this.router.navigate([homeRouteName])

  }

  onBlur(inputPhoneNo: IonInput) {
    const phoneNumber = parsePhoneNumber(inputPhoneNo.value + "", "US")
    if (phoneNumber?.isValid())
      inputPhoneNo.value = phoneNumber.formatNational()
  }
}
