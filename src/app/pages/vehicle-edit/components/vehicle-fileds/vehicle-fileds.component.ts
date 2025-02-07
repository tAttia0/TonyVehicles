import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonButton, IonIcon, IonInput, IonItem, IonSelect, IonSelectOption } from '@ionic/angular/standalone';
import { ERR_VEHICLE_NOT_FOUND } from 'src/app/shared/app-constats/app-message';
import { SVG_DOWNLOAD } from 'src/app/shared/app-constats/app-svg';
import { E_VEHICLE_FIELDS, VehicleModel } from 'src/app/shared/db-models/Vehicle-model';
import { AlertService } from 'src/app/shared/services/alert.service';
import { VehicleService } from 'src/app/shared/services/vehicle.service';
import { D_STATE_CITY } from 'src/assets/data/states-cities';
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

export class VehicleFiledsComponent implements OnChanges {

  constructor(private service: VehicleService,
    private alertService: AlertService,
  ) { }

  vehicleFields = E_VEHICLE_FIELDS
  vehicle: VehicleModel = {} as VehicleModel
  VehicleStatus = D_VEHICLE_STATUS
  VehicleStyle = D_VEHICLE_STYLE
  VehicleTransmission = D_VEHICLE_TRANSMISSION
  VehicleDrivet = D_VEHICLE_DRIVET
  StateList = D_STATE_CITY
  VehicleDoors = D_VEHICLE_DOORS

  SvgDownload = SVG_DOWNLOAD
  CityList: string[] = []


  @Input() StockNo: string = "";

  @Output() valueChange = new EventEmitter<VehicleModel>();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['StockNo'] && changes['StockNo'].currentValue) {
      this.getvehicle(changes['StockNo'].currentValue);
    }
  }

  getvehicle(StockNo: string) {
    this.vehicle = {} as VehicleModel
    this.service.getItem(StockNo).subscribe(vehicle => {
      if (vehicle) {
        Object.assign(this.vehicle, vehicle);
        this.setCityListOptions(this.vehicle.State)
      }
      else {
        this.alertService.toastError(ERR_VEHICLE_NOT_FOUND)
      }
      this.valueChange.emit(this.vehicle)
    })
  }

  onChange(ev?: any) {
    if (ev && ev.target && ev.target.label) {
      if (ev.target.label == this.vehicleFields.State) this.setCityListOptions(ev.target.value)
    }

    this.valueChange.emit(this.vehicle)
  }

  setCityListOptions(State: string) {
    this.CityList = [...(this.StateList.find(x => x.State === State)?.Cities ?? [])];
  }

}
