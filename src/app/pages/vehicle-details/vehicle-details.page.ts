import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IonButton, IonContent, IonHeader, IonIcon, IonLabel, IonSegment, IonSegmentButton } from '@ionic/angular/standalone';
import { ToastrService } from 'ngx-toastr';
import { C_ALERT_CONFIG } from 'src/app/shared/app-config';
import { C_CAR_TABS, C_HOME } from 'src/app/shared/app-constats/app-constats';
import { ERR_VEHICLE_NOT_FOUND } from 'src/app/shared/app-constats/app-message';
import { homeRouteName, idRouteExtName } from 'src/app/shared/app-constats/app-router-name';
import { VehicleModel } from 'src/app/shared/db-models/Vehicle-model';
import { VehicleService } from 'src/app/shared/services/vehicle.service';
import { ImageSliderComponent } from "../../components/image-slider/image-slider.component";
import { ToolbarComponent } from "../../components/toolbar/toolbar.component";
import { YoutubePlayerComponent } from './../../components/youtube-player/youtube-player.component';
import { VehicleFiledsComponent } from './components/vehicle-fileds/vehicle-fileds.component';

@Component({
  selector: 'app-vehicle-details',
  templateUrl: './vehicle-details.page.html',
  styleUrls: ['./vehicle-details.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, CommonModule, FormsModule,
    IonLabel, YoutubePlayerComponent, IonIcon, IonButton,
    ToolbarComponent, IonSegment, IonSegmentButton,
    ImageSliderComponent,
    VehicleFiledsComponent
  ]
})
export class VehicleDetailsPage implements OnInit {

  CarTabs = C_CAR_TABS
  Home = C_HOME

  vehicle: VehicleModel = {} as VehicleModel
  ExteriorImages: File[] | string[] = []
  InteriorImages: File[] | string[] = []

  constructor(private route: ActivatedRoute, private router: Router, private service: VehicleService, private alertService: ToastrService) { }

  ngOnInit() {
    const StockNo = this.route.snapshot.paramMap.get(idRouteExtName) ?? "";

    this.getItem(StockNo)
  }

  getItem(StockNo: string) {
    this.service.getItem(StockNo).subscribe(vehicle => {
      Object.assign(this.vehicle, {});
      this.ExteriorImages = []
      this.InteriorImages = []
      if (!vehicle) {
        this.alertService.error(ERR_VEHICLE_NOT_FOUND, "", C_ALERT_CONFIG)
        return
      }
      Object.assign(this.vehicle, vehicle);
      this.ExteriorImages = this.vehicle?.ExteriorImages ? [...this.vehicle.ExteriorImages] : [];
      this.InteriorImages = this.vehicle?.InteriorImages ? [...this.vehicle.InteriorImages] : [];
    })

  }

  onClick() {
    this.router.navigate(["/" + homeRouteName]);
  }
}
