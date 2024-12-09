import { Component, output } from '@angular/core';
import { IonButton, IonIcon } from '@ionic/angular/standalone';
import { C_UPLOAD_PHOTOS } from 'src/app/shared/app-constats';

@Component({
  selector: 'app-upload-image',
  standalone: true,
  templateUrl: './upload-image.component.html',
  styleUrls: ['./upload-image.component.scss'],
  imports: [
    IonButton, IonIcon
  ]
})
export class UploadImageComponent {
  UploadPhotos = C_UPLOAD_PHOTOS
  valueChange = output<File[]>();



  onFileChange(arg0: any) {
    const files: File[] = Array.from(arg0.target.files);
    this.valueChange.emit(files)
  }

}
