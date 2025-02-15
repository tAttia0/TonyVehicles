import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, output, SimpleChanges } from '@angular/core';
import { Router } from '@angular/router';
import { IonButton, IonCard, IonCardContent, IonCardTitle } from '@ionic/angular/standalone';
import { C_DELETE, C_DETAILS, C_EDIT } from 'src/app/shared/app-constats/app-constats';
import { detailRouteName, vehicleEditRouteName } from 'src/app/shared/app-constats/app-router-name';
import { E_VEHICLE_FIELDS, VehicleModel } from 'src/app/shared/db-models/Vehicle-model';
import { VehicleService } from 'src/app/shared/services/vehicle.service';
import { CardItemBoxComponent } from '../card-item-box/card-item-box.component';
import { ImageSliderComponent } from "../../../../components/image-slider/image-slider.component";
import { DarkModeService } from 'src/app/shared/services/dark-mode-service';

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
  C_Edit = C_EDIT
  C_Delete = C_DELETE

  @Input({ required: true }) vehicle: VehicleModel = {} as VehicleModel;
  @Input({ required: true }) canWrite = false
  @Output() deleteClicked = new EventEmitter<void>();

  mergedImages: string[] = [];

  constructor(private router: Router, private service: VehicleService,public darkMode: DarkModeService) { }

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
  onDeleteCLick(stockNo: string) {
    this.service.deleteItem(stockNo).then(() => this.deleteClicked.emit())
  }

  onEditCLick(stockNo: string) {
    this.router.navigate(["/" + vehicleEditRouteName, stockNo]);

  }
}

