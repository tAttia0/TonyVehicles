import { Component, OnDestroy, OnInit } from '@angular/core';
import { IonInfiniteScroll, IonInfiniteScrollContent } from '@ionic/angular/standalone';
import { ToastrService } from 'ngx-toastr';
import { firstValueFrom, Subscription } from 'rxjs';
import { VehicleModel } from 'src/app/shared/db-models/Vehicle-model';
import { VehicleService } from 'src/app/shared/services/vehicle.service';
import { CardFilterComponent } from "../card-filter/card-filter.component";
import { CardItemComponent } from "../card-item/card-item.component";
// import { ViewWillEnter } from '@ionic/angular'; // Import the correct lifecycle hook
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-card-list',
  standalone: true,
  templateUrl: './card-list.component.html',
  styleUrls: ['./card-list.component.scss'],
  imports: [CardFilterComponent, CardItemComponent, IonInfiniteScroll, IonInfiniteScrollContent]
})

export class CardListComponent implements OnInit, OnDestroy {
  private subscription: Subscription;

  vehicleList: VehicleModel[] = [];
  searchQuery = '';
  loading = false;
  hasMoreData = true;
  canWrite = false;

  constructor(private service: VehicleService, private alertService: ToastrService, route: ActivatedRoute) {
    this.subscription = route.params.subscribe(async params => {
      this.canWrite = await this.service.hasWritePermission();
    });
  }

  ngOnInit() {
    this.loadPaginatedData();

  }

  loadPaginatedData(event?: any) {
    if (this.loading || (!this.hasMoreData && !this.searchQuery)) {
      if (event) event.target.complete();
      return;
    }

    if (this.searchQuery) {
      this.service.getFilteredItems(this.searchQuery).then(items => {
        this.vehicleList = [...items].sort((a, b) => {
          const dateA = new Date(a.timeStamp.replace(/-/g, '/'));
          const dateB = new Date(b.timeStamp.replace(/-/g, '/'));
          return dateB.getTime() - dateA.getTime(); // Sort in descending order
        });
        this.hasMoreData = false;
      }).catch(error => this.alertService.error(error.message));
    } else {
      this.loading = true;
      firstValueFrom(this.service.getPaginatedItems()).then((rows) => {
        const newRows = rows.filter(row => !this.vehicleList.includes(row));
        this.vehicleList = [...this.vehicleList, ...newRows];
        this.hasMoreData = rows.length >= 4;
        this.loading = false;
        if (event) event.target.complete();
      }).catch(error => this.alertService.error(error.message));
    }
  }

  searchValueChanged(query: string) {
    this.searchQuery = query;
    this.vehicleList = [];
    this.hasMoreData = true;
    this.loadPaginatedData();
  }

  onIonInfinite(event: any) {
    this.loadPaginatedData(event);
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}