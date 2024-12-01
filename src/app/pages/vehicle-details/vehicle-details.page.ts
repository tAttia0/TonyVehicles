import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader } from '@ionic/angular/standalone';
import { ImageSliderComponent } from "../../components/image-slider/image-slider.component";
import { ToolbarComponent } from "../../components/toolbar/toolbar.component";

@Component({
  selector: 'app-vehicle-details',
  templateUrl: './vehicle-details.page.html',
  styleUrls: ['./vehicle-details.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, CommonModule, FormsModule, ToolbarComponent, ImageSliderComponent]
})
export class VehicleDetailsPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
