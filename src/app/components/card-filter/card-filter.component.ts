import { Component, OnDestroy, OnInit, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonItem, IonSelect, IonSelectOption } from '@ionic/angular/standalone';
import { Subscription } from 'rxjs';
import { C_CAR_MARK, C_CAR_STATE, C_CAR_YEAR, C_SELECT_ALL } from 'src/app/shared/app-constats';
import { VehicleService } from 'src/app/shared/services/vehicle.service';

export interface SelectedFields {
  Year: string,
  Brand: string,
  State: string

}

@Component({
  selector: 'app-card-filter',
  standalone: true,
  templateUrl: './card-filter.component.html',
  styleUrls: ['./card-filter.component.scss'],
  imports: [
    IonItem,
    IonSelect,
    IonSelectOption,
    FormsModule,
  ]
})
export class CardFilterComponent implements OnInit, OnDestroy {
  private subscriptions = new Subscription();

  carYear = C_CAR_YEAR
  carMark = C_CAR_MARK
  carState = C_CAR_STATE
  selectAll = C_SELECT_ALL

  uniqueYears: string[] = []
  uniqueBrands: string[] = []
  uniqueState: string[] = []

  selectedFields: SelectedFields = { Year: "", Brand: "", State: "" }

  valueChange = output<SelectedFields>();

  constructor(private service: VehicleService) { }

  ngOnInit(): void {
    // Subscribe to the uniqueYears$ observable to get the updated values
    let tempSub = this.service.uniqueYears$.subscribe((years: string[]) => {
      this.uniqueYears = years;
    });
    this.subscriptions.add(tempSub)

    // Similarly, subscribe to uniqueBrands$ and uniqueStates$
    tempSub = this.service.uniqueBrands$.subscribe((brands: string[]) => {
      this.uniqueBrands = brands;
    });
    this.subscriptions.add(tempSub)

    tempSub = this.service.uniqueStates$.subscribe((states: string[]) => {
      this.uniqueState = states;
    });
    this.subscriptions.add(tempSub)
  }

  onFilterChange(): void {
    this.valueChange.emit(this.selectedFields)
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }
}
