import { Component } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  standalone: true,
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent {

  constructor(private meta: Meta) { }

  // constructor() {
  //   // document.title = C_APP_NAME
  // }
}
