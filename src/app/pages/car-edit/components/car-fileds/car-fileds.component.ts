import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonInput, IonItem } from '@ionic/angular/standalone';
import { VehicleFields, VehicleModel } from 'src/app/shared/db-models/Vehicle-model';

@Component({
  selector: 'app-car-fileds',
  standalone: true,
  templateUrl: './car-fileds.component.html',
  styleUrls: ['./car-fileds.component.scss'],
  imports: [
    IonInput, IonItem, FormsModule
  ]
})
export class CarFiledsComponent {
  vehicleFields = VehicleFields
  vehicle: VehicleModel = {} as VehicleModel

  value = input<VehicleModel>();
  valueChange = output<VehicleModel>();

  onChange() {
    this.valueChange.emit(this.vehicle)
  }
}
