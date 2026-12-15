import { DOCUMENT } from '@angular/common';
import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { DEFAULT_LANG, Lang, LANGS } from '../models/lang.model';
import { SEO_PATHS, SeoPage } from '../models/seo.model';
import { LangSwitchItem } from '../../shared/components/atoms/lang-switch/lang-switch.model';

@Injectable({
  providedIn: 'root'
})
export class LangService {

  /** ============ @INJECTS ============ */
  private TRANSLATE: TranslateService = inject(TranslateService);
  private DOC: Document = inject(DOCUMENT);


  /** ============ @VARIABLES ============ */
  public readonly current: WritableSignal<Lang> = signal(DEFAULT_LANG);


  /** ============ @METHODS ============ */

  /** Activa el idioma: traducciones, signal y atributo lang del <html> */
  public use = (lang: Lang): Observable<object> => {
    this.current.set(lang);
    this.DOC.documentElement.lang = lang;
    return this.TRANSLATE.use(lang);
  }

  /** La misma página en cada idioma, para el selector ES | EN */
  public itemsFor = (page: SeoPage): LangSwitchItem[] => {
    return LANGS.map((lang) => ({ lang, path: this.pathFor(lang, page) }));
  }

  /** Ruta de una página en un idioma: /es, /en/s1 */
  public pathFor = (lang: Lang, page: SeoPage): string => {
    return `/${lang}${SEO_PATHS[page]}`;
  }
}
