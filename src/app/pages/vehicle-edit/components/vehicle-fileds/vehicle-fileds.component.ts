import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonInput, IonItem } from '@ionic/angular/standalone';
import { VehicleFields, VehicleModel } from 'src/app/shared/db-models/Vehicle-model';

@Component({
  selector: 'app-vehicle-fileds',
  standalone: true,
  templateUrl: './vehicle-fileds.component.html',
  styleUrls: ['./vehicle-fileds.component.scss'],
  imports: [
    IonInput, IonItem, FormsModule
  ]
})
export class VehicleFiledsComponent {
  vehicleFields = VehicleFields
  vehicle: VehicleModel = {} as VehicleModel

  value = input<VehicleModel>();
  valueChange = output<VehicleModel>();

  onChange() {
    this.valueChange.emit(this.vehicle)
  }
}
