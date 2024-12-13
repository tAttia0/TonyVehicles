import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { IonCard, IonCardContent, IonCardTitle } from '@ionic/angular/standalone';
import { E_VEHICLE_FIELDS, VehicleModel } from 'src/app/shared/db-models/Vehicle-model';
import { CardItemBoxComponent } from '../card-item-box/card-item-box.component';
import { ImageSliderComponent } from "../image-slider/image-slider.component";

@Component({
  selector: 'app-card-item',
  standalone: true,
  templateUrl: './card-item.component.html',
  styleUrls: ['./card-item.component.scss'],
  imports: [IonCard, IonCardTitle, CommonModule,
    IonCardContent, ImageSliderComponent, CardItemBoxComponent]
})
export class CardItemComponent implements OnChanges {

  vehicleFields = E_VEHICLE_FIELDS



  @Input({ required: true }) vehicle: VehicleModel = {} as VehicleModel;
  mergedImages: string[] = [];



  ngOnChanges(changes: SimpleChanges): void {
    if (changes['vehicle']) {
      this.mergedImages = [
        ...(this.vehicle?.ExteriorImages || []),
        ...(this.vehicle?.InteriorImages || [])
      ];
    }
  }

}

