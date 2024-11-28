import { Component, OnInit } from '@angular/core';
import { IonItem, IonLabel, IonSelect, IonSelectOption } from '@ionic/angular/standalone';
import { C_CAR_MARK, C_CAR_YEAR } from 'src/app/shared/app-constats';

@Component({
  selector: 'app-card-filter',
  standalone: true,
  templateUrl: './card-filter.component.html',
  styleUrls: ['./card-filter.component.scss'],
  imports: [
    IonItem,
    IonSelect,
    IonSelectOption,
    IonLabel
  ]
})
export class CardFilterComponent implements OnInit {

  carYear = C_CAR_YEAR
  carMark = C_CAR_MARK

  constructor() { }

  ngOnInit() { }

}
