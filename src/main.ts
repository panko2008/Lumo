import { bootstrapApplication } from '@angular/platform-browser';
import { LOCALE_ID } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeSl from '@angular/common/locales/sl';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// Slovenski zapis cen in datumov (npr. 24,99 €)
registerLocaleData(localeSl);

bootstrapApplication(App, {
  ...appConfig,
  providers: [...appConfig.providers, { provide: LOCALE_ID, useValue: 'sl' }],
}).catch((err) => console.error(err));
