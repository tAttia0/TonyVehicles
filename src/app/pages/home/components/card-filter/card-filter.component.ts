import { Component, inject, OnDestroy, OnInit, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonButton, IonIcon, IonItem, IonSearchbar } from '@ionic/angular/standalone';
import { Subscription } from 'rxjs';
import { C_ADD, C_SELECT_ALL_STATE } from 'src/app/shared/app-constats/app-constats';
import { vehicleEditRouteName } from 'src/app/shared/app-constats/app-router-name';
import { SVG_ADD } from 'src/app/shared/app-constats/app-svg';
import { LoginStateService } from 'src/app/shared/services/login-state.service';
import { UniqueRecordsStateCityService } from 'src/app/shared/services/unique-records-state-city.service';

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
    FormsModule,
    IonSearchbar,
    IonButton,
    IonIcon
  ]
})
export class CardFilterComponent implements OnInit, OnDestroy {

  private subscriptions = new Subscription();
  loginStateService = inject(LoginStateService);

  // carState = C_CAR_STATE
  selectAll = C_SELECT_ALL_STATE
  CAdd = C_ADD
  SvgAdd = SVG_ADD
  
  uniqueState: string[] = []

  selectedFields: SelectedFields = { searchText: "", State: "" }

  valueChange = output<string>();
  isLoggedIn: boolean = false;

  constructor(private service: UniqueRecordsStateCityService,private router: Router) { }

  ngOnInit(): void {
    let tempSub = this.service.getAll().subscribe((states: string[]) => {
      this.uniqueState = states;
    });
    this.subscriptions.add(tempSub)

    tempSub = this.loginStateService.isLoggedIn$.subscribe((isLoggedIn) => {
      this.isLoggedIn = isLoggedIn;
    });

    this.subscriptions.add(tempSub)
  }

  onFilterChange(): void {
    const searchSting = (this.selectedFields.State.replace("-", " ") + " " + this.selectedFields.searchText).trim()
    this.valueChange.emit(searchSting)
  }

  onAddClick() {
    this.router.navigate(["/" + vehicleEditRouteName]);
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }
}
