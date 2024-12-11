import { Component } from '@angular/core';
import { IonContent, IonHeader } from '@ionic/angular/standalone';
import { CardFilterComponent } from 'src/app/components/card-filter/card-filter.component';
import { CardListComponent } from 'src/app/components/card-list/card-list.component';
import { ToolbarComponent } from 'src/app/components/toolbar/toolbar.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonHeader,
    IonContent,
    CardListComponent,
    CardFilterComponent,
    ToolbarComponent
  ],
})
export class HomePage {
  constructor() { }
}
