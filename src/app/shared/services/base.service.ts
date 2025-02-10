import { Injectable } from '@angular/core';
import { AngularFireDatabase, AngularFireList } from '@angular/fire/compat/database';
import { catchError, firstValueFrom, map, Observable, throwError } from 'rxjs';
import { ERR_ITEM_NOT_FOUND, MSG_CONFORM_DELTE, MSG_ITEM_ADDED_UPDATED, MSG_ITEM_DELETED } from '../app-constats/app-message';
import { InfiniteScrollService } from './InfiniteScrollService';
import { AlertService } from './alert.service';
import { FileService } from './file-service';

@Injectable({
  providedIn: 'root'
})
export class BaseService<tableModel> {

  dbPath = "/"
  tableRef!: AngularFireList<tableModel>;

  constructor(public db: AngularFireDatabase,
    public infiniteScrollService: InfiniteScrollService<tableModel>,
    private alertService: AlertService,
    public fileService: FileService) { }

  getAll() {
    return this.tableRef.valueChanges().pipe(
      catchError((error) => {
        this.alertService.toastError(error)
        return throwError(() => error);
      })
    )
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

  getItem(id: string): Observable<tableModel | null> {
    return this.db.object<tableModel>(this.dbPath + "/" + id).valueChanges().pipe(
      catchError((error) => {
        this.alertService.toastError(error)
        return throwError(() => error);
      })
    )
  }

  addUpdateItem(id: string, item: tableModel) {
    return this.tableRef.set(id, item).then(() => {
      this.alertService.toastSuccess(MSG_ITEM_ADDED_UPDATED)
    }).catch((error) => {
      this.alertService.toastError(error)
    })
  }

  async deleteItem(id: string): Promise<tableModel | null > {
    const confirmed = await this.alertService.confirmAlert(MSG_CONFORM_DELTE);
    if (!confirmed) return null

    const item = await firstValueFrom(this.getItem(id));
    if (!item) {
      this.alertService.toastError(ERR_ITEM_NOT_FOUND)
      return null
    }

    return this.tableRef.remove(id).then(() => {
      this.alertService.toastSuccess(MSG_ITEM_DELETED)
      return item
    }).catch((error) => {
      this.alertService.toastError(error)
      return null
    })
  }

  getPaginatedItems(): Observable<tableModel[]> {
    return this.infiniteScrollService.getPaginatedItems(this.dbPath);
  }

  resetPagination(): void {
    this.infiniteScrollService.resetPagination();
  }

  async hasWritePermission(): Promise<boolean> {
    try {
      await this.tableRef.set("temp", {} as tableModel);
      await this.tableRef.remove("temp");
      return true;
    } catch (error: any) {
      return false;
    }
  }
}
