import { Component, OnInit } from '@angular/core';
import { VehicleModel } from 'src/app/shared/db-models/Vehicle-model';
import { VehicleService } from 'src/app/shared/services/vehicle.service';
import { CardFilterComponent, SelectedFields } from '../card-filter/card-filter.component';
import { CardItemComponent } from "../card-item/card-item.component";

@Component({
  selector: 'app-card-list',
  standalone: true,
  templateUrl: './card-list.component.html',
  styleUrls: ['./card-list.component.scss'],
  imports: [CardItemComponent, CardFilterComponent],
})
export class CardListComponent implements OnInit {
  vehicleList: VehicleModel[] = []
  filteredVehicleList: VehicleModel[] = []

  selectedFields: SelectedFields = {} as SelectedFields


  constructor(private service: VehicleService) { }

  ngOnInit() {
    this.service.getAll().subscribe(rows => {
      this.vehicleList = rows
      this.filteredVehicleList = rows
    })
  }

  filterVehicles(): void {
    this.filteredVehicleList = [...this.vehicleList.filter(vehicle =>
      (!this.selectedFields.Year || vehicle.Year.toLowerCase() === this.selectedFields.Year.toLowerCase()) &&
      (!this.selectedFields.Brand || vehicle.Brand.toLowerCase() === this.selectedFields.Brand.toLowerCase()) &&
      (!this.selectedFields.State || (vehicle.State + "-" + vehicle.City).toLowerCase() === this.selectedFields.State.toLowerCase())
    )];
  }

  filteredValueChange(filteredValue: SelectedFields) {
    console.log(filteredValue)
    this.selectedFields = filteredValue
    this.filterVehicles()
  }
}
