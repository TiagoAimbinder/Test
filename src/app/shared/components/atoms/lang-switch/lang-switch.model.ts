import { Lang } from '../../../../core/models/lang.model';

export interface LangSwitchItem {
  lang: Lang;
  /** Ruta de la misma página en ese idioma */
  path: string;
}
