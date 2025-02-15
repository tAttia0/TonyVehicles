import { Component, OnDestroy, OnInit } from '@angular/core';
import { IonInfiniteScroll, IonInfiniteScrollContent } from '@ionic/angular/standalone';
import { firstValueFrom, Subscription } from 'rxjs';
import { VehicleModel } from 'src/app/shared/db-models/Vehicle-model';
import { VehicleService } from 'src/app/shared/services/vehicle.service';
import { CardFilterComponent } from "../card-filter/card-filter.component";
import { CardItemComponent } from "../card-item/card-item.component";
// import { ViewWillEnter } from '@ionic/angular'; // Import the correct lifecycle hook
import { ActivatedRoute } from '@angular/router';
import { AlertService } from 'src/app/shared/services/alert.service';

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

  constructor(private service: VehicleService, private alertService: AlertService, route: ActivatedRoute) {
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
      }).catch(error => this.alertService.toastError(error.message));
    } else {
      this.loading = true;
      firstValueFrom(this.service.getPaginatedItems()).then((rows) => {
        const newRows = rows.filter(row => !this.vehicleList.includes(row));
        this.vehicleList = [...this.vehicleList, ...newRows];
        this.hasMoreData = rows.length >= 4;
        this.loading = false;
        if (event) event.target.complete();
      }).catch(error => this.alertService.toastError(error.message));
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

  onDeleteClick() {
    this.searchValueChanged(this.searchQuery)
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  removeUnwantedCar() {
    const carsList = ["334383", "896139", "046308", "556000", "504412", "U69886", "234420", "055214", "223050", "H534812", "323394", "346972", "584305", "531575", "529716", "751278", "708878", "103182", "73996", "098626", "523845", "398391", "520299", "575771", "394827", "362871", "547283", "806813", "100433", "026675"]
    let count = 0
    this.service.getAll().subscribe(cars => {
      cars.forEach(car => {
        const f = carsList.find((a) => a.toLowerCase() == car.StockNo.toLowerCase())
        if (!f) {
          this.service.deleteItem(car.StockNo)
          console.log(car.StockNo)
        }
        if (!f) count = count + 1
      })
      console.log(count)
    })
  }
}