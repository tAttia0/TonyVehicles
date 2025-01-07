import { CommonModule, formatDate } from '@angular/common';
import { Component, ViewChild } from '@angular/core';
import { IonButton, IonContent, IonHeader, IonIcon, IonLabel, IonSegment, IonSegmentButton } from '@ionic/angular/standalone';
import { ToastrService } from 'ngx-toastr';
import { C_ALERT_CONFIG, C_VEHICLE_EXTERIOR_STORAGE_PATH, C_VEHICLE_INTERIOR_STORAGE_PATH, C_VEHICLE_STORAGE_PATH } from 'src/app/shared/app-config';
import { C_CAR_TABS, C_SAVE } from 'src/app/shared/app-constats';
import { ERR_INVALID_FIELDS, ERR_INVALID_VIN, ERR_INVALID_YEAR_1, ERR_INVALID_YEAR_2, ERR_UPLOAD_EXTERIOR, ERR_UPLOAD_INTERIOR, ERR_VEHICLE_NOT_FOUND, MSG_VEHICLE_ADDED } from 'src/app/shared/app-message';
import { E_VEHICLE_FIELDS, VehicleModel } from 'src/app/shared/db-models/Vehicle-model';
import { FileService } from 'src/app/shared/services/file-service';
import { VehicleService } from 'src/app/shared/services/vehicle.service';
import { VinValidator } from 'src/app/shared/vin-validator';
// import vehicleData from 'src/assets/data/data.json'; // Adjust the path to your file
import { ImageSliderComponent } from "../../components/image-slider/image-slider.component";
import { ToolbarComponent } from "../../components/toolbar/toolbar.component";
import { UploadImageComponent } from "./components/upload-image/upload-image.component";
import { VehicleFiledsComponent } from './components/vehicle-fileds/vehicle-fileds.component';

@Component({
  selector: 'app-vehicle-edit',
  templateUrl: './vehicle-edit.page.html',
  styleUrls: ['./vehicle-edit.page.scss'],
  standalone: true,
  imports: [IonButton, IonLabel, IonSegmentButton, IonSegment, IonContent, IonIcon,
    IonHeader, CommonModule, ToolbarComponent, VehicleFiledsComponent, ImageSliderComponent, UploadImageComponent]
})
export class VehicleEditPage {

  CarTabs = [...C_CAR_TABS.slice(0, C_CAR_TABS.length - 2)]
  Save = C_SAVE
  ExteriorImages: File[] | string[] = []
  InteriorImages: File[] | string[] = []

  @ViewChild('vehicleFields') vehicleFiledsComponent!: VehicleFiledsComponent;
  vehicle: VehicleModel = {} as VehicleModel

  constructor(private storageService: FileService, private service: VehicleService, private alertService: ToastrService) { }

  validFields(): boolean {
    if (!this.ExteriorImages || this.ExteriorImages.length == 0) {
      this.alertService.error(ERR_UPLOAD_EXTERIOR, "", C_ALERT_CONFIG)
      return false;
    }

    if (!this.InteriorImages || this.InteriorImages.length == 0) {
      this.alertService.error(ERR_UPLOAD_INTERIOR, "", C_ALERT_CONFIG)
      return false;
    }

    const invalidFields: string[] = [];

    Object.keys(E_VEHICLE_FIELDS).forEach((element) => {
      const value = this.vehicle[element as keyof VehicleModel];

      if (!(element == "OfficialTrailer" || element == "SafetyTest"))
        if (value === undefined || value === null || value.toString().trim() === "") {
          invalidFields.push(element);
        }
    });

    if (invalidFields.length > 0) {
      this.alertService.error(`${ERR_INVALID_FIELDS} ${invalidFields.join(", ")}`, "", C_ALERT_CONFIG);
      return false;
    }

    const vehicleYear = Number(this.vehicle.Year)
    if (isNaN(vehicleYear)) {
      this.alertService.error(ERR_INVALID_YEAR_1, "", C_ALERT_CONFIG)
      return false;
    }

    const currentYear = new Date().getFullYear();

    if (this.vehicle.Year && (vehicleYear < 1970 || vehicleYear > currentYear)) {
      this.alertService.error(ERR_INVALID_YEAR_2, "", C_ALERT_CONFIG)
      return false;
    }

    if (!VinValidator.isValid(this.vehicle.VIN)) {
      this.alertService.error(ERR_INVALID_VIN, "", C_ALERT_CONFIG)
      return false;
    };
    return true;
  }

  getvehicleClick(StockNo: string) {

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

      this.vehicleFiledsComponent.setListOptions()
    })

  }

  async onSaveClick() {

    if (!this.validFields()) return;
    let exteriorDownloadURLs: string[] = []
    let interiorDownloadURLs: string[] = []
    try {
      // Upload files and get download URLs
      const StoragePath = C_VEHICLE_STORAGE_PATH + this.vehicle.StockNo + "/"

      if (this.isFileArray(this.ExteriorImages))
        exteriorDownloadURLs = await this.storageService.uploadFiles(StoragePath + C_VEHICLE_EXTERIOR_STORAGE_PATH, this.ExteriorImages as File[]);

      if (this.isFileArray(this.InteriorImages))
        interiorDownloadURLs = await this.storageService.uploadFiles(StoragePath + C_VEHICLE_INTERIOR_STORAGE_PATH, this.InteriorImages as File[]);

      this.vehicle.timeStamp = formatDate(Date(), 'dd-MMM-yyyy hh:mm a', 'en-US')
      // Add record with the array of image URLs
      await this.service.addItem(this.vehicle.StockNo, {
        ...this.vehicle,
        ExteriorImages: exteriorDownloadURLs.length ? exteriorDownloadURLs : this.vehicle.ExteriorImages,
        InteriorImages: interiorDownloadURLs.length ? interiorDownloadURLs : this.vehicle.InteriorImages,
      });

      this.alertService.success(MSG_VEHICLE_ADDED, "", C_ALERT_CONFIG)

    } catch (error: any) {
      this.alertService.error(error, "", C_ALERT_CONFIG)

      // Rollback: Delete all uploaded files if something goes wrong
      await this.storageService.deleteFiles(exteriorDownloadURLs);
      await this.storageService.deleteFiles(interiorDownloadURLs);
    }
  }

  isFileArray(ImageFiles: any): boolean {
    return Array.isArray(ImageFiles) && ImageFiles.every((item) => item instanceof File);

  }

  // onTempClick() {
  //   vehicleData.Vehicles.forEach(x => {
  //     const tempVehicle: VehicleModel = {
  //       StockNo: x.StockNumber,
  //       Status: "AVAILABLE",
  //       Brand: x.Make,
  //       Model: x.Model,
  //       Trim: x.Trim,
  //       Style: x.BodyType,
  //       Engine: x.Engine.replace("LITER","L"),
  //       Transmission: x.Transmission,
  //       ExteriorColor: x.ExteriorColor ?? "",
  //       Year: x.Year.toString(),
  //       Mileage: x.Odometer.toString(),
  //       Doors: x.Doors,
  //       Drivetrain: x.Drivetrain,
  //       VIN: x.Vin,
  //       City: "NEWORK",
  //       State: "NJ",
  //       Dealer: "PYRAMIDS AUTO OUTLET",
  //       Price: x.VehiclePrice.toString(),
  //       ExteriorImages: [],
  //       InteriorImages: [],
  //       OfficialTrailer: "",
  //       timeStamp: formatDate(Date(), 'dd-MMM-yyyy hh:mm a', 'en-US')
  //     }
  //     // console.log(tempVehicle)
  //     this.service.addItem(tempVehicle.StockNo, {...tempVehicle});
  //   })
  // }
}
