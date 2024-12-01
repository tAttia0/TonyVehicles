import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AngularFireStorage } from '@angular/fire/compat/storage';
import { IonButton, IonContent, IonHeader, IonIcon, IonLabel, IonSegment, IonSegmentButton } from '@ionic/angular/standalone';
import { C_SAVE, C_UPLOAD_PHOTOS, E_CAR_TABS } from 'src/app/shared/app-constats';
import { VehicleModel } from 'src/app/shared/db-models/Vehicle-model';
import { ImageSliderComponent } from "../../components/image-slider/image-slider.component";
import { ToolbarComponent } from "../../components/toolbar/toolbar.component";
import { VehicleFiledsComponent } from './components/vehicle-fileds/vehicle-fileds.component';
import { VehicleService } from 'src/app/shared/services/vehicle.service';

@Component({
  selector: 'app-vehicle-edit',
  templateUrl: './vehicle-edit.page.html',
  styleUrls: ['./vehicle-edit.page.scss'],
  standalone: true,
  imports: [IonButton, IonIcon, IonLabel, IonSegmentButton, IonSegment, IonContent,
    IonHeader, CommonModule, ToolbarComponent, VehicleFiledsComponent, ImageSliderComponent]
})
export class VehicleEditPage implements OnInit {

  CarTabs = E_CAR_TABS
  UploadPhotos = C_UPLOAD_PHOTOS
  Save = C_SAVE

  vehicle: VehicleModel = {} as VehicleModel

  constructor(private fireStorage: AngularFireStorage,private service: VehicleService) { }

  onUploadClick() {

  }

  ngOnInit() {
  }

  async onSaveClick() {
    let a = await this.service.addItem(this.vehicle)
    console.log(a.key);
  }

  async onFileChange(arg0: any) {
    console.log("test")
    return
    const f: File = arg0.target.files[0]
    const path = "/images/" + f.name


    const uploaddate = await this.fireStorage.upload(path, f)
    const url = await uploaddate.ref.getDownloadURL()
    console.log(url)
  }

}
