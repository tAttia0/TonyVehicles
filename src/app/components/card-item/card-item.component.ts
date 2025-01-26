import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { IonButton, IonCard, IonCardContent, IonCardTitle } from '@ionic/angular/standalone';
import { E_VEHICLE_FIELDS, VehicleModel } from 'src/app/shared/db-models/Vehicle-model';
import { CardItemBoxComponent } from '../card-item-box/card-item-box.component';
import { ImageSliderComponent } from "../image-slider/image-slider.component";
import { Router } from '@angular/router';
import { detailRouteName } from 'src/app/shared/app-constats/app-router-name';
import { C_DETAILS } from 'src/app/shared/app-constats/app-constats';

@Component({
  selector: 'app-card-item',
  standalone: true,
  templateUrl: './card-item.component.html',
  styleUrls: ['./card-item.component.scss'],
  imports: [IonCard, IonCardTitle, CommonModule, IonButton,
    IonCardContent, ImageSliderComponent, CardItemBoxComponent]
})
export class CardItemComponent implements OnChanges {

  vehicleFields = E_VEHICLE_FIELDS
  C_Details = C_DETAILS
  @Input({ required: true }) vehicle: VehicleModel = {} as VehicleModel;
  mergedImages: string[] = [];

  constructor(private router: Router) {}


  ngOnChanges(changes: SimpleChanges): void {
    if (changes['vehicle']) {
      this.mergedImages = [
        ...(this.vehicle?.ExteriorImages || []),
        ...(this.vehicle?.InteriorImages || [])
      ];
    }
  }

  onDetailsCLick(stockNo: string) {
    this.router.navigate(["/" + detailRouteName, stockNo]);

  }
}

