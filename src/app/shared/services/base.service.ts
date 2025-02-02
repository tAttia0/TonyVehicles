import { Injectable } from '@angular/core';
import { AngularFireDatabase, AngularFireList } from '@angular/fire/compat/database';
import { firstValueFrom, map, Observable } from 'rxjs';
import { InfiniteScrollService } from './InfiniteScrollService';

@Injectable({
  providedIn: 'root'
})
export class BaseService<tableModel> {

  dbPath = "/"
  tableRef!: AngularFireList<tableModel>;

  constructor(public db: AngularFireDatabase, public infiniteScrollService: InfiniteScrollService<tableModel>) { }

  getAll() {
    return this.tableRef.valueChanges()
  }

  getFilteredItems(query: string): Promise<tableModel[]> {
    const searchQuery = query.toLowerCase().trim().split(' ');
    return firstValueFrom(this.getAll().pipe(
      map(items => {
        const filteredItems = items.filter(item =>
          searchQuery.every(word =>
            Object.values(item as any).some(value =>
              String(value).toLowerCase().includes(word)
            )
          )
        );
        return filteredItems;
      })
    ));
  }

  getItem(id: string):Observable<tableModel | null> {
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

  async hasWritePermission(): Promise<boolean> {
    try {
      await this.tableRef.set("temp",{} as tableModel);
      await this.tableRef.remove("temp");
      return true;
    } catch (error: any) {
      return false;
    }
  }
}
