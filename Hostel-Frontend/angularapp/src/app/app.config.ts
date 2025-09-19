import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([
        (req, next) => {
          const apiBase = 'http://localhost:8080/api';
          const url = req.url.startsWith('http') ? req.url : `${apiBase}${req.url.startsWith('/') ? req.url : '/' + req.url}`;
          return next(req.clone({ url }));
        }
      ])
    )
  ]
};
