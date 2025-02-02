import { Injectable } from '@angular/core';
import { BehaviorSubject, firstValueFrom } from 'rxjs';
import { N_UniqueRecordsStateCityTable } from '../db-models/unique-record-model';
import { N_VehicleTable, VehicleModel } from '../db-models/Vehicle-model';
import { BaseService } from './base.service';

@Injectable({
  providedIn: 'root'
})
export class VehicleService extends BaseService<VehicleModel> {

  override dbPath = N_VehicleTable
  override tableRef = this.db.list<VehicleModel>(this.dbPath)

  override addItem(id: string, item: VehicleModel): Promise<void> {
    item.SearchIndex = this.generateSearchIndex(item)
    return super.addItem(id, item).then(() => this.upSetStateCity(item, "upset"))
  }

  override updateItem(id: string, item: VehicleModel): Promise<void> {
    item.SearchIndex = this.generateSearchIndex(item)
    return super.updateItem(id, item).then(() => this.upSetStateCity(item, "upset"))
  }

  override async deleteItem(id: string): Promise<void> {
    const item = await firstValueFrom(super.getItem(id));
    return super.deleteItem(id).then(() => {
      this.upSetStateCity(item, 'delete');
    });

  }

  private generateSearchIndex(vehicle: VehicleModel): string {
    const fieldsToInclude = {
      StockNo: vehicle.StockNo,
      //   Status: vehicle.Status,
      Brand: vehicle.Brand,
      Model: vehicle.Model,
      Trim: vehicle.Trim,
      Style: vehicle.Style,
      Engine: vehicle.Engine,
      Transmission: vehicle.Transmission,
      //   ExteriorColor: vehicle.ExteriorColor,
      Year: vehicle.Year,
      //   Mileage: vehicle.Mileage,
      //   Doors: vehicle.Doors,
      Drivetrain: vehicle.Drivetrain,
      VIN: vehicle.VIN,
      City: vehicle.City,
      State: vehicle.State,
      //   Dealer: vehicle.Dealer,
      //   Price: vehicle.Price,
      //   SafetyTest: vehicle.SafetyTest,
    };

    // Concatenate all relevant fields into a single searchable string
    return Object.values(fieldsToInclude)
      .filter((value) => !!value) // Remove null or undefined values
      .map((value) => value
        .toString()
        .toLowerCase()
        .trim()
        .replace(/[|,.$%#@!^&*()_+={}[\]:;"'<>\?/\\~`-]/g, '')
      )
      .sort()
      .join(' '); // Join all fields with a space
  }

  upSetStateCity(item: VehicleModel | null, action: 'upset' | 'delete'): any {
    if (!item) return
    const uniqueKey = `${item.State}-${item.City}`;
    const uniqueRef = this.db.object<string>(N_UniqueRecordsStateCityTable + "/" + uniqueKey)
    if (action == 'upset')
      uniqueRef.set(uniqueKey);
    else {
      this.db
        .list<VehicleModel>(this.dbPath, (ref) =>
          ref.orderByChild('Status').equalTo(item.Status)
        )
        .valueChanges()
        .subscribe((vehicles: VehicleModel[]) => {
          const hasDuplicate = vehicles.some(
            (vehicle) => vehicle.City === item.City && vehicle !== item
          );

          if (!hasDuplicate) {
            // Only remove if no duplicate combination exists
            uniqueRef.remove();
          }
        });
    }
  }
}

