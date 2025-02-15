import { Component, Input } from '@angular/core';
import { E_VEHICLE_FIELDS, VehicleModel } from 'src/app/shared/db-models/Vehicle-model';
import { CardItemBoxComponent, E_FONT_SIZE } from "../../../home/components/card-item-box/card-item-box.component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-vehicle-fileds',
  standalone: true,
  templateUrl: './vehicle-fileds.component.html',
  styleUrls: ['./vehicle-fileds.component.scss'],
  imports: [
    CardItemBoxComponent,CommonModule
  ]
})
export class VehicleFiledsComponent {

  fontSize = E_FONT_SIZE.small
  @Input({ required: true }) vehicle: VehicleModel = {} as VehicleModel;
  vehicleFields = E_VEHICLE_FIELDS
}
