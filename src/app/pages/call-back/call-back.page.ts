import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonButton, IonContent, IonHeader, IonInput, IonItem, IonLabel, IonList, IonListHeader } from '@ionic/angular/standalone';
import { C_AGREE_SUBMIT, C_CALLBACK_AGREEMENT, C_PHONE_NUMBER, C_WE_WILL_CALL_YOU_BACK, C_ENTER_YOUR_NAME as C_YOUR_NAME } from 'src/app/shared/app-constats';
import { ToolbarComponent } from "../../components/toolbar/toolbar.component";

//https://www.npmjs.com/package/libphonenumber-js
import { Router } from '@angular/router';
import { isValidPhoneNumber, parsePhoneNumberFromString as parsePhoneNumber } from 'libphonenumber-js';
import { homeRouteName } from 'src/app/shared/app-router-name';
import { CallbackModel } from 'src/app/shared/db-models/callback-model';
import { CallbackService } from 'src/app/shared/services/callback.service';
import { ERR_ENTER_YOUR_NAME, ERR_PHONE_NUMBER_1, ER_PHONE_NUMBER_2 } from 'src/app/shared/app-message';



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
  YourName = C_YOUR_NAME
  PhoneNumber = C_PHONE_NUMBER

  formError: string = ""
  constructor(private service: CallbackService, private router: Router) {

  }


  onSubmitClick(i_name: any, i_phoneNo: any) {
    this.formError = ""
    if (!i_name) this.formError = ERR_ENTER_YOUR_NAME

    if (i_phoneNo) {
      if (!isValidPhoneNumber(i_phoneNo, 'US'))
        this.formError = this.formError + "<br/>" + ER_PHONE_NUMBER_2
    }
    else
      this.formError = this.formError + "<br/>" + ERR_PHONE_NUMBER_1


    if (this.formError) return;
    let callbackitem: CallbackModel = { customerName: i_name, customerPhoneNumber: i_phoneNo }


    this.service.addItem(callbackitem)

    this.router.navigate([homeRouteName])

  }

  onBlur(inputPhoneNo: IonInput) {
    const phoneNumber = parsePhoneNumber(inputPhoneNo.value + "", "US")
    if (phoneNumber?.isValid())
      inputPhoneNo.value = phoneNumber.formatNational()
  }
}
