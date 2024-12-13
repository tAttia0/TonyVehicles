import { Component, OnInit } from '@angular/core';
import { CardItemComponent } from "../card-item/card-item.component";
import { VehicleService } from 'src/app/shared/services/vehicle.service';
import { VehicleModel } from 'src/app/shared/db-models/Vehicle-model';

@Component({
  selector: 'app-card-list',
  standalone: true,
  templateUrl: './card-list.component.html',
  styleUrls: ['./card-list.component.scss'],
  imports: [CardItemComponent],
})
export class CardListComponent implements OnInit {
  VehicleList: VehicleModel[] = []

  constructor(private service: VehicleService) { }

  ngOnInit() {
    this.service.getAll().snapshotChanges().subscribe(rows => {
      this.VehicleList =[]
      rows.map(c => {
        this.VehicleList = [...this.VehicleList, c.payload.val() || {} as VehicleModel];
      })

      this.VehicleList.sort((a, b) => {
        const timestampA = parseInt(a.id, 10); // Convert 'id' to number
        const timestampB = parseInt(b.id, 10); // Convert 'id' to number
        return timestampB - timestampA; // For descending order
      });
    })

    
  }

}
