import { Injectable } from '@angular/core';
import { N_UniqueRecordsStateCityTable } from '../db-models/unique-record-model';
import { BaseService } from './base.service';
@Injectable({
  providedIn: 'root',
})
export class UniqueRecordsStateCityService extends BaseService<string> {
  override dbPath = N_UniqueRecordsStateCityTable
  override tableRef = this.db.list<string>(this.dbPath)

}
