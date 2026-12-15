import { ApplicationConfig } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { provideClientHydration } from '@angular/platform-browser';
import { provideTranslateService, TranslateLoader } from '@ngx-translate/core';

import { routes } from './app.routes';
import { StaticTranslateLoader } from './core/utils/translate-loader.util';
import { DEFAULT_LANG } from './core/models/lang.model';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(
      routes,
      // Los links de la página hacen scroll con ScrollService (sin #). Esto cubre entrar con un link
      // compartido como /es/s1#contacto, y volver arriba de todo al cambiar de página.
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'top' }),
    ),
    provideClientHydration(),
    provideTranslateService({
      defaultLanguage: DEFAULT_LANG,
      loader: { provide: TranslateLoader, useClass: StaticTranslateLoader },
    }),
  ]
};
