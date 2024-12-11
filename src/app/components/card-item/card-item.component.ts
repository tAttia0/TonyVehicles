import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle } from '@ionic/angular/standalone';
import { C_DOORS, C_DRIVETRAIN, C_MILEAGE, C_STOCK_NO, C_TRIM } from 'src/app/shared/app-constats';
import { VehicleModel } from 'src/app/shared/db-models/Vehicle-model';
import { FileService } from 'src/app/shared/services/file-service';
import { ImageSliderComponent } from "../image-slider/image-slider.component";

@Component({
  selector: 'app-card-item',
  standalone: true,
  templateUrl: './card-item.component.html',
  styleUrls: ['./card-item.component.scss'],
  imports: [IonCard, IonCardHeader, IonCardTitle, CommonModule,
    IonCardSubtitle, IonCardContent, ImageSliderComponent]
})
export class CardItemComponent {

  StockNo = C_STOCK_NO
  Mileage = C_MILEAGE
  Trim = C_TRIM
  Doors = C_DOORS
  Drivetrain = C_DRIVETRAIN

  @Input({ required: false }) vehicle: VehicleModel = {} as VehicleModel;
  
  mergedImages: string[] = [
    ...(this.vehicle.ExteriorImages || []),
    ...(this.vehicle.InteriorImages || [])
  ];

  // @Input({ required: false }) private _vehicle: VehicleModel = {} as VehicleModel;
  // public get vehicle(): VehicleModel {
  //   return this._vehicle;
  // }
  // public set vehicle(value: VehicleModel) {
  //   this.getAllImages(value)
  //   this._vehicle = value;
  // }

  // constructor(private fileService: FileService) { }
  
  // getAllImages(value: VehicleModel) {
  //   let all = value.ExteriorImages.

  // }

}

