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
  items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  VehicleList: VehicleModel[] = []

  constructor(private service: VehicleService) { }

  ngOnInit() {
    this.service.getAll().snapshotChanges().subscribe(rows => {
      // console.log(rows)
    })
    this.VehicleList
  }

}
