import { Injectable } from '@angular/core';
import { AngularFireDatabase } from '@angular/fire/compat/database';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root',
})
export class InfiniteScrollService<tableModel> {
    private pageSize = 4; // Fetch 4 items per page
    private lastKey: string | null = null;
    private hasMoreData = true;
  
    constructor(private db: AngularFireDatabase) {}
  
    getPaginatedItems(dbPath: string): Observable<tableModel[]> {
      if (!this.hasMoreData) return of([]);
  
      const queryFn = (ref: any) => {
        let query = ref.orderByKey().limitToFirst(this.pageSize + 1); // Fetch one extra item
        if (this.lastKey) {
          query = query.startAfter(this.lastKey); // Start after the last key
        }
        return query;
      };
  
      return this.db.list<tableModel>(dbPath, queryFn).snapshotChanges().pipe(
        map((snapshots) => {
          const items = snapshots.map((snap) => ({
            id: snap.key, // Extract Firebase key
            ...(snap.payload.val() as tableModel),
          }));
  
          if (items.length <= this.pageSize) {
            this.hasMoreData = false; // No more data available
          } else {
            this.lastKey = items.pop()?.id || null; // Update the last key and remove the extra item
          }
  
          return items;
        })
      );
    }
  
    resetPagination(): void {
      this.lastKey = null;
      this.hasMoreData = true;
    }
}
