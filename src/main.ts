import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getDatabase, provideDatabase } from '@angular/fire/database';

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules)), provideFirebaseApp(() => initializeApp({"projectId":"tonyvehicles-bb835","appId":"1:708159159615:web:df9bc8f97de2c75042e78a","databaseURL":"https://tonyvehicles-bb835-default-rtdb.firebaseio.com","storageBucket":"tonyvehicles-bb835.firebasestorage.app","apiKey":"AIzaSyCKV3NJmc9e-wugOVQJ8_3MH_jBfdjZtE0","authDomain":"tonyvehicles-bb835.firebaseapp.com","messagingSenderId":"708159159615","measurementId":"G-0QDWMVBBCY"})), provideDatabase(() => getDatabase()),
  ],
});
