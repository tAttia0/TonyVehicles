import { Injectable } from '@angular/core';
import { AngularFireDatabase } from '@angular/fire/compat/database';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Filter {
  key: string;
  value: string;
}

@Injectable({
  providedIn: 'root',
})
export class InfiniteScrollService<tableModel> {
  public pageSize = 4; // Fetch 4 items per page
  private lastKey: string | null = null;
  private hasMoreData = true;

  constructor(private db: AngularFireDatabase) { }

  /**
    * Retrieves paginated items from the database.
    *
    * @param dbPath The database path to retrieve items from.
    *
    * @returns An observable of paginated items.
    */
  getPaginatedItems(dbPath: string, filters?: Filter[]): Observable<tableModel[]> {
    // If there's no more data to fetch, return an empty array
    if (!this.hasMoreData) return of([]);

    // Define the query function to retrieve items from the database
    const queryFn = (ref: any) => {
      let query: any;

      // Retrieve items in ascending order by key
      query = ref.orderByKey();

      // Apply filters if provided
      if (filters) {
        filters.forEach((filter) => {
          query = query.orderByChild(filter.key).equalTo(filter.value);
        });
      }

      // If a last key is provided, start retrieving items after the last key
      if (this.lastKey) {
        query = query.startAt(this.lastKey);
      }

      // Limit the number of items retrieved to the page size + 1
      return query.limitToFirst(this.pageSize + 1);
    };

    // Retrieve paginated items from the database using the query function
    return this.db.list<tableModel>(dbPath, queryFn).snapshotChanges().pipe(
      // Map the retrieved items to a formatted array
      map((snapshots) => {
        const items = snapshots.map((snap) => ({
          id: snap.key, // Extract the Firebase key
          ...(snap.payload.val() as tableModel),
        }));

        // If the number of items retrieved is less than or equal to the page size,
        // indicate that there's no more data to fetch
        if (items.length <= this.pageSize) {
          this.hasMoreData = false;
        } else {
          // Update the last key and remove the extra item
          this.lastKey = items.pop()?.id || null;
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
