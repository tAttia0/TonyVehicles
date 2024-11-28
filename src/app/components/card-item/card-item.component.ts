import { Component, OnInit } from '@angular/core';
import { IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle } from '@ionic/angular/standalone';
import { C_DOORS, C_DRIVETRAIN, C_MILEAGE, C_STOCK_NO, C_TRIM } from 'src/app/shared/app-constats';
import { ImageSliderComponent } from "../image-slider/image-slider.component";

@Component({
  selector: 'app-card-item',
  standalone: true,
  templateUrl: './card-item.component.html',
  styleUrls: ['./card-item.component.scss'],
  imports: [IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, ImageSliderComponent]
})
export class CardItemComponent implements OnInit {

  StockNo = C_STOCK_NO
  Mileage = C_MILEAGE
  Trim = C_TRIM
  Doors = C_DOORS
  Drivetrain = C_DRIVETRAIN

  constructor() { }

  ngOnInit() { }

}
