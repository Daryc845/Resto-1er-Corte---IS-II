import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

// Usamos el appConfig que ya tiene los providers (incluyendo provideRouter(routes))
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
