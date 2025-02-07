import { Injectable } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { ToastrService } from 'ngx-toastr';
import { C_ALERT_CONFIG } from '../app-config';
import { C_APP_NAME, C_CANCEL, C_OK } from '../app-constats/app-constats';

@Injectable({
    providedIn: 'root'
})
export class AlertService {

    constructor(private alertController: AlertController, private toastService: ToastrService) { }

    async confirmAlert(message: string) {
        const roleText = "confirm"
        const alert = await this.alertController.create({
            header: C_APP_NAME,
            message,
            buttons: [
                C_CANCEL,
                {
                    text: C_OK,
                    role: roleText
                }
            ]
        });

        await alert.present();

        const { role } = await alert.onDidDismiss();
        return role == roleText;
    }

    toastError(msg: string) {
        this.toastService.error(msg, "", C_ALERT_CONFIG)
    }

    toastSuccess(msg: string) {
        this.toastService.success(msg, "", C_ALERT_CONFIG)
    }
}