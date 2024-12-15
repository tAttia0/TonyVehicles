import { Injectable } from '@angular/core';
import { AngularFireDatabase, AngularFireList } from '@angular/fire/compat/database';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BaseService<tableModel> {

  dbPath = "/"
  tableRef!: AngularFireList<tableModel>; 

  constructor(public db: AngularFireDatabase) { }

  getAll() {
    return this.tableRef.valueChanges()
  }

  getFilteredItems(query: any): Observable<tableModel[]> {
    const filteredRef = this.db.list<tableModel>(this.dbPath, query);
    return filteredRef.valueChanges();
  }
  
  getItem(id: string) {
    return this.db.object(this.dbPath + "/" + id)
  }

  addItem(item: tableModel) {
    return this.tableRef.push(item)
  }

  updateItem(id: string, item: tableModel) {
    return this.tableRef.update(id, item)
  }

  deleteItem(id: string) {
    return this.tableRef.remove(id)
  }

}
