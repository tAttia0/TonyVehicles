import { Injectable } from '@angular/core';
import { CallbackModel, N_callbackTable } from '../db-models/callback-model';
import { BaseService } from './base.service';
@Injectable({
  providedIn: 'root',
})
export class CallbackService extends BaseService<CallbackModel> {
  override dbPath = N_callbackTable
  override tableRef = this.db.list<CallbackModel>(this.dbPath)

}
