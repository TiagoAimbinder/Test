import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { map } from 'rxjs';
import { LangService } from '../services/lang.service';
import { DEFAULT_LANG, isLang } from '../models/lang.model';

/** Activa el idioma del prefijo de la ruta (/es, /en) antes de renderizar la página */
export const langGuard: CanActivateFn = (route) => {
  const path = route.routeConfig?.path;
  const lang = isLang(path) ? path : DEFAULT_LANG;
  return inject(LangService).use(lang).pipe(map(() => true));
};
