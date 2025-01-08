import { Injectable } from '@angular/core';
import { AngularFireDatabase, AngularFireList } from '@angular/fire/compat/database';
import { Observable } from 'rxjs';
import { InfiniteScrollService } from './InfiniteScrollService';

@Injectable({
  providedIn: 'root'
})
export class BaseService<tableModel> {

  dbPath = "/"
  tableRef!: AngularFireList<tableModel>;

  constructor(public db: AngularFireDatabase,private infiniteScrollService: InfiniteScrollService<tableModel>) { }

  getAll() {
    return this.tableRef.valueChanges()
  }

  getFilteredItems(query: any): Observable<tableModel[]> {
    const filteredRef = this.db.list<tableModel>(this.dbPath, query);
    return filteredRef.valueChanges();
  }

  getItem(id: string) {
    return this.db.object<tableModel>(this.dbPath + "/" + id).valueChanges()
  }

  addItem(id: string, item: tableModel) {
    return this.tableRef.set(id, item)
  }

  updateItem(id: string, item: tableModel) {
    return this.tableRef.update(id, item)
  }

  deleteItem(id: string) {
    return this.tableRef.remove(id)
  }

  getPaginatedItems(): Observable<tableModel[]> {
    return this.infiniteScrollService.getPaginatedItems(this.dbPath);
  }

  resetPagination(): void {
    this.infiniteScrollService.resetPagination();
  }

}
