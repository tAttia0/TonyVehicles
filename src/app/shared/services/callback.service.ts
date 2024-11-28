import { Injectable } from '@angular/core';
import { callbackModel } from '../db-models/callback-model';
import { N_callbackTable } from '../db-models/table-name';
import { BaseService } from './base.service';
@Injectable({
  providedIn: 'root',
})
export class CallbackService extends BaseService<callbackModel> {
  override dbPath = N_callbackTable
  override tableRef = this.db.list<callbackModel>(this.dbPath)

}
