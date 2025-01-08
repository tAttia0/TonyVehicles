import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { N_VehicleTable, VehicleModel } from '../db-models/Vehicle-model';
import { BaseService } from './base.service';

@Injectable({
  providedIn: 'root'
})
export class VehicleService extends BaseService<VehicleModel> {

  uniqueYears$ = new BehaviorSubject<string[]>([]); // Reactive uniqueYears
  uniqueBrands$ = new BehaviorSubject<string[]>([]); // Optional for Brands
  uniqueStates$ = new BehaviorSubject<string[]>([]); // Optional for State

  override dbPath = N_VehicleTable
  override tableRef = this.db.list<VehicleModel>(this.dbPath)


  override getAll(): Observable<VehicleModel[]> {
    return super.getAll().pipe(
      map((vehicles: VehicleModel[]) => this.sortVehicles(vehicles))
    );
  }

  override getPaginatedItems(): Observable<VehicleModel[]> {
    return super.getPaginatedItems().pipe(
      map((vehicles: VehicleModel[]) => this.sortVehicles(vehicles))
    );
  }

  private sortVehicles(vehicles: VehicleModel[]): VehicleModel[] {
    vehicles.sort((a: any, b: any) => {
      const timestampA = parseInt(a.id, 10);
      const timestampB = parseInt(b.id, 10);
      return timestampB - timestampA; // Descending order
    });
    return vehicles;
  }

  getUniqueValues(vehicles: VehicleModel[]) {
    // Sorting the unique years in descending order
    const uniqueYears = Array.from(new Set(vehicles.map(vehicle => vehicle.Year)))
      .sort((a, b) => b.localeCompare(a));  // Sorting in descending order
  
    // Sorting the unique brands in ascending order
    const uniqueBrands = Array.from(new Set(vehicles.map(vehicle => vehicle.Brand)))
      .sort((a, b) => a.localeCompare(b));  // Sorting in ascending order
  
    // Sorting the unique states (State + City) in ascending order
    const uniqueStates = Array.from(new Set(vehicles.map(vehicle => `${vehicle.State}-${vehicle.City}`)))
      .sort((a, b) => a.localeCompare(b));  // Sorting in ascending order
  
    // Emit the sorted unique values
    this.uniqueYears$.next(uniqueYears);
    this.uniqueBrands$.next(uniqueBrands);
    this.uniqueStates$.next(uniqueStates);
  }

}

