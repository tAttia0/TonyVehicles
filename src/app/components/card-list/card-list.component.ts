import { Component, OnInit } from '@angular/core';
import { IonInfiniteScroll, IonInfiniteScrollContent } from '@ionic/angular/standalone';
import { VehicleModel } from 'src/app/shared/db-models/Vehicle-model';
import { VehicleService } from 'src/app/shared/services/vehicle.service';
import { CardFilterComponent, SelectedFields } from '../card-filter/card-filter.component';
import { CardItemComponent } from "../card-item/card-item.component";

@Component({
  selector: 'app-card-list',
  standalone: true,
  templateUrl: './card-list.component.html',
  styleUrls: ['./card-list.component.scss'],
  imports: [CardItemComponent, CardFilterComponent, IonInfiniteScroll, IonInfiniteScrollContent],
})

export class CardListComponent implements OnInit {
  vehicleList: VehicleModel[] = [];
  filteredVehicleList: VehicleModel[] = [];
  selectedFields: SelectedFields = {} as SelectedFields;
  loading = false;
  hasMoreData = true;

  constructor(private service: VehicleService) { }

  ngOnInit() {
    this.loadPaginatedData();
  }

  loadPaginatedData(event?: any) {
    if (this.loading || !this.hasMoreData) {
      if (event) event.target.complete();
      return;
    }
  
    this.loading = true;
  
    this.service.getPaginatedItems().subscribe(
      (rows) => {
        if (rows.length < 4) this.hasMoreData = false; // Adjusted for the new page size
        this.vehicleList = [...this.vehicleList, ...rows];
        this.filterVehicles();
        this.loading = false;
        if (event) event.target.complete();
      },
      () => {
        this.loading = false;
        if (event) event.target.complete();
      }
    );
  }

  filterVehicles() {
    this.filteredVehicleList = this.vehicleList.filter(
      (vehicle) =>
        (!this.selectedFields.Year || vehicle.Year.toLowerCase() === this.selectedFields.Year.toLowerCase()) &&
        (!this.selectedFields.Brand || vehicle.Brand.toLowerCase() === this.selectedFields.Brand.toLowerCase()) &&
        (!this.selectedFields.State || (vehicle.State + "-" + vehicle.City).toLowerCase() === this.selectedFields.State.toLowerCase())
    );
  }

  filteredValueChange(filteredValue: SelectedFields) {
    this.selectedFields = filteredValue;
    this.resetPagination();
    this.loadPaginatedData();
  }

  resetPagination() {
    this.service.resetPagination();
    this.vehicleList = [];
    this.filteredVehicleList = [];
    this.hasMoreData = true;
  }

  onIonInfinite(event: any) {
    console.log(event)
    this.loadPaginatedData(event);
  }
}
