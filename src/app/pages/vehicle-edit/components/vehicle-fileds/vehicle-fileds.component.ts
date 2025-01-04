import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonButton, IonIcon, IonInput, IonItem, IonSelect, IonSelectOption } from '@ionic/angular/standalone';
import { E_VEHICLE_FIELDS, VehicleModel } from 'src/app/shared/db-models/Vehicle-model';
import { D_STATE_CITY } from 'src/assets/data/states-cities';
import { D_VEHICLE_BRANDS } from 'src/assets/data/vehicle-brands';
import { D_VEHICLE_DOORS } from 'src/assets/data/vehicle-doors';
import { D_VEHICLE_DRIVET } from 'src/assets/data/vehicle-drivetrain';
import { D_VEHICLE_STATUS } from 'src/assets/data/vehicle-status';
import { D_VEHICLE_STYLE } from 'src/assets/data/vehicle-style';
import { D_VEHICLE_TRANSMISSION } from 'src/assets/data/vehicle-transmission';


@Component({
  selector: 'app-vehicle-fileds',
  standalone: true,
  templateUrl: './vehicle-fileds.component.html',
  styleUrls: ['./vehicle-fileds.component.scss'],
  imports: [
    IonInput, IonItem, FormsModule, IonSelect, IonSelectOption, IonButton, IonIcon
  ]
})

export class VehicleFiledsComponent {

  vehicleFields = E_VEHICLE_FIELDS
  vehicle: VehicleModel = {} as VehicleModel
  VehicleStatus = D_VEHICLE_STATUS
  Vehiclebrands = D_VEHICLE_BRANDS
  VehicleStyle = D_VEHICLE_STYLE
  VehicleTransmission = D_VEHICLE_TRANSMISSION
  VehicleDrivet = D_VEHICLE_DRIVET
  StateList = D_STATE_CITY
  VehicleDoors = D_VEHICLE_DOORS

  VehicleModels: string[] = []
  CityList: string[] = []


  value = input<VehicleModel>();
  valueChange = output<VehicleModel>();
  getvehicleClick = output<string>();


  onGetvehicle(stockNo: string) {
    this.getvehicleClick.emit(stockNo)
  }

  onChange(ev?: any) {
    if (ev && ev.target && ev.target.label) {
      if (ev.target.label == this.vehicleFields.Brand) this.setModelListOptions(ev.target.value)

      if (ev.target.label == this.vehicleFields.State) this.setCityListOptions(ev.target.value)

    }

    this.valueChange.emit(this.vehicle)
  }

  setModelListOptions(Brand: string) {
    this.VehicleModels = [...(this.Vehiclebrands.find(x => x.brand === Brand)?.models ?? [])];
  }

  setCityListOptions(State: string) {
    this.CityList = [...(this.StateList.find(x => x.State === State)?.Cities ?? [])];
  }

  setListOptions(): void {
    this.setModelListOptions(this.vehicle.Brand)
    this.setCityListOptions(this.vehicle.State)
  }
}
