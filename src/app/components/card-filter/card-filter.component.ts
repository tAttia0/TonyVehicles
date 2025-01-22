import { Component, OnDestroy, OnInit, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonItem, IonSelect, IonSelectOption, IonSearchbar } from '@ionic/angular/standalone';
import { Subscription } from 'rxjs';
import { C_SELECT_ALL_STATE } from 'src/app/shared/app-constats';
import { UniqueRecordsStateCityService } from 'src/app/shared/services/unique-records-state-city.service';
import { VehicleService } from 'src/app/shared/services/vehicle.service';

export interface SelectedFields {
  searchText: string,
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
    IonSearchbar
  ]
})
export class CardFilterComponent implements OnInit, OnDestroy {
  private subscriptions = new Subscription();

  // carState = C_CAR_STATE
  selectAll = C_SELECT_ALL_STATE

  uniqueState: string[] = []

  selectedFields: SelectedFields = { searchText: "",  State: "" }

  valueChange = output<string>();

  constructor(private service: UniqueRecordsStateCityService) { }

  ngOnInit(): void {
    let tempSub = this.service.getAll().subscribe((states: string[]) => {
      this.uniqueState = states;
    });
    this.subscriptions.add(tempSub)
  }

  onFilterChange(): void {
    const searchSting = (this.selectedFields.State.replace("-", " ") + " " + this.selectedFields.searchText).trim()
    this.valueChange.emit(searchSting)
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }
}
