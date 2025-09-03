import { bootstrapApplication } from '@angular/platform-browser';
import { inject } from '@angular/core'; //
import { INIT_LANG, appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

// const initLang = inject(INIT_LANG);
// initLang();

bootstrapApplication(AppComponent, appConfig).catch((err) => console.error(err));
