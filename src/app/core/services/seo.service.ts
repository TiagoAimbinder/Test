import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { TranslateService } from '@ngx-translate/core';
import { environment } from '../../../env/environment';
import { DEFAULT_LANG, Lang, LANGS } from '../models/lang.model';
import { SEO_PATHS, SeoPage } from '../models/seo.model';
import { LangService } from './lang.service';

@Injectable({
  providedIn: 'root'
})
export class SeoService {

  /** ============ @INJECTS ============ */
  private TITLE: Title = inject(Title);
  private META: Meta = inject(Meta);
  private DOC: Document = inject(DOCUMENT);
  private TRANSLATE: TranslateService = inject(TranslateService);
  private LangSrv: LangService = inject(LangService);


  /** ============ @METHODS ============ */

  /** Título, descripción, canonical, hreflang y Open Graph de la página en el idioma activo */
  public set = (page: SeoPage): void => {
    const lang: Lang = this.LangSrv.current();
    const title: string = this.TRANSLATE.instant(`SEO.${page}.TITLE`);
    const description: string = this.TRANSLATE.instant(`SEO.${page}.DESCRIPTION`);
    const url = (l: Lang): string => `${environment.siteUrl}/${l}${SEO_PATHS[page]}`;

    this.TITLE.setTitle(title);
    this.META.updateTag({ name: 'description', content: description });
    this.META.updateTag({ property: 'og:title', content: title });
    this.META.updateTag({ property: 'og:description', content: description });
    this.META.updateTag({ property: 'og:url', content: url(lang) });
    this.META.updateTag({ property: 'og:locale', content: lang === 'es' ? 'es_AR' : 'en_US' });

    this.setLink('canonical', url(lang));
    LANGS.forEach((l) => this.setLink('alternate', url(l), l));
    this.setLink('alternate', url(DEFAULT_LANG), 'x-default');
  }

  /** Crea o actualiza un <link> del head */
  private setLink = (rel: string, href: string, hreflang?: string): void => {
    const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]`;
    let link = this.DOC.head.querySelector<HTMLLinkElement>(selector);
    if (!link) {
      link = this.DOC.createElement('link');
      link.rel = rel;
      if (hreflang) link.hreflang = hreflang;
      this.DOC.head.appendChild(link);
    }
    link.href = href;
  }
}
