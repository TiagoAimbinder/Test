/** Idiomas del sitio: cada uno tiene su prefijo de ruta (/es, /en) */
export type Lang = 'es' | 'en';

export const LANGS: Lang[] = ['es', 'en'];

export const DEFAULT_LANG: Lang = 'es';

export const isLang = (value: string | undefined | null): value is Lang => {
  return !!value && (LANGS as string[]).includes(value);
};
