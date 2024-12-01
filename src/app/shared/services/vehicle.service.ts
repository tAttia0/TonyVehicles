import { Injectable } from '@angular/core';
import { BaseService } from './base.service';
import { N_VehicleTable, VehicleModel } from '../db-models/Vehicle-model';

@Injectable({
  providedIn: 'root'
})
export class VehicleService  extends BaseService<VehicleModel>{

  override dbPath = N_VehicleTable
  override tableRef = this.db.list<VehicleModel>(this.dbPath)

}
