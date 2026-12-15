/** Páginas con SEO propio. La clave coincide con SEO.<KEY> en assets/i18n */
export type SeoPage = 'SELECTOR' | 'S1';

/** Ruta de cada página dentro del prefijo de idioma */
export const SEO_PATHS: Record<SeoPage, string> = {
  SELECTOR: '',
  S1: '/s1',
};
