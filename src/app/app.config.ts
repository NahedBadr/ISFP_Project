// import {
//   ApplicationConfig,
//   provideBrowserGlobalErrorListeners,
//   provideZoneChangeDetection,
// } from '@angular/core';
// import { provideRouter } from '@angular/router';

// import { routes } from './app.routes';
// import { provideHttpClient, withInterceptors } from '@angular/common/http';
// import { AppInterceptor } from './interceptor/App-interceptor';

// export const appConfig: ApplicationConfig = {
//   providers: [
//     provideBrowserGlobalErrorListeners(),
//     provideZoneChangeDetection({ eventCoalescing: true }),
//     provideRouter(routes),
//     provideHttpClient(withInterceptors([AppInterceptor])),
//   ],
// };

import { ApplicationConfig, APP_INITIALIZER } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { AppInterceptor } from './interceptor/App-interceptor';

import { importProvidersFrom } from '@angular/core';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';
import { InjectionToken } from '@angular/core';
// factory
export function HttpLoaderFactory(http: HttpClient) {
  return new (TranslateHttpLoader as any)(http, './assets/i18n/', '.json');

  //return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}

// init lang before app load
export function initLangFactory(): () => void {
  return () => {
    const saved = localStorage.getItem('app_lang') || 'en';
    document.documentElement.setAttribute('lang', saved);
    document.documentElement.setAttribute('dir', saved === 'ar' ? 'rtl' : 'ltr');
    document.body.classList.toggle('rtl', saved === 'ar');
  };
}
export const INIT_LANG = new InjectionToken<() => void>('INIT_LANG');

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([AppInterceptor])),

    importProvidersFrom(
      TranslateModule.forRoot({
        loader: {
          provide: TranslateLoader,
          useFactory: HttpLoaderFactory,
          deps: [HttpClient],
        },
      })
    ),

    // note dublicate replace it with
    {
      provide: APP_INITIALIZER,
      useFactory: initLangFactory,
      multi: true,
    },

    // {
    //   provide: INIT_LANG,
    //   useValue: () => {
    //     const saved = localStorage.getItem('app_lang') || 'en';
    //     document.documentElement.setAttribute('lang', saved);
    //     document.documentElement.setAttribute('dir', saved === 'ar' ? 'rtl' : 'ltr');
    //     document.body.classList.toggle('rtl', saved === 'ar');
    //   },
    // },
  ],
};

// import { ApplicationConfig, APP_INITIALIZER, importProvidersFrom } from '@angular/core';
// import { provideRouter } from '@angular/router';
// import { routes } from './app.routes';

// import { provideHttpClient, withInterceptors } from '@angular/common/http';
// import { AppInterceptor } from './interceptor/App-interceptor';

// import { TranslateModule, TranslateLoader, TranslateService } from '@ngx-translate/core';
// import { TranslateHttpLoader } from '@ngx-translate/http-loader';
// import { HttpClient } from '@angular/common/http';

// // factory
// export function HttpLoaderFactory(http: HttpClient) {
//   return new TranslateHttpLoader(http, './assets/i18n/', '.json');
// }

// // init lang before app load
// export function initLangFactory(translate: TranslateService) {
//   return () => {
//     const saved = localStorage.getItem('app_lang') || 'en';
//     document.documentElement.setAttribute('lang', saved);
//     document.documentElement.setAttribute('dir', saved === 'ar' ? 'rtl' : 'ltr');
//     document.body.classList.toggle('rtl', saved === 'ar');

//     translate.setDefaultLang('en');
//     translate.use(saved);
//   };
// }

// export const appConfig: ApplicationConfig = {
//   providers: [
//     provideRouter(routes),
//     provideHttpClient(withInterceptors([AppInterceptor])),

//     // هنا نستخدم importProvidersFrom عادي
//     importProvidersFrom(TranslateModule),

//     // ونوفر الـ Loader بشكل صريح
//     {
//       provide: TranslateLoader,
//       useFactory: HttpLoaderFactory,
//       deps: [HttpClient],
//     },

//     TranslateService,

//     {
//       provide: APP_INITIALIZER,
//       useFactory: initLangFactory,
//       deps: [TranslateService],
//       multi: true,
//     },
//   ],
// };
