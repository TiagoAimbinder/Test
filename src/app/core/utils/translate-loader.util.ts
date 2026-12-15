import { TranslateLoader } from '@ngx-translate/core';
import { Observable, of } from 'rxjs';
import es from '../../../assets/i18n/es.json';
import en from '../../../assets/i18n/en.json';
import { Lang } from '../models/lang.model';

const DICTIONARIES: Record<Lang, object> = { es, en };

/**
 * Carga las traducciones desde los JSON de assets/i18n en el build.
 * A diferencia del TranslateHttpLoader, funciona en el prerender (SSR) sin pedir nada por HTTP.
 */
export class StaticTranslateLoader implements TranslateLoader {
  getTranslation(lang: string): Observable<object> {
    return of(DICTIONARIES[lang as Lang] ?? DICTIONARIES.es);
  }
}
