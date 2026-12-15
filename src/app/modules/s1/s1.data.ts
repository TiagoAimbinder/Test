import { MechStep } from '../../shared/components/organism/mechanism/mechanism.model';
import { NavLink } from '../../shared/components/organism/navbar/navbar.model';
import { Lang } from '../../core/models/lang.model';

/** Contenido fijo de la landing del S1. Los textos están en assets/i18n (S1_PAGE) */

export const S1_NAV: NavLink[] = [
  { key: 'NAVBAR_COMP.LINKS.PRODUCT', section: 'producto' },
  { key: 'NAVBAR_COMP.LINKS.SPECS', section: 'especificaciones' },
  { key: 'NAVBAR_COMP.LINKS.VIDEO', section: 'video' },
];

export const S1_FOOTER_LINKS: NavLink[] = [
  ...S1_NAV,
  { key: 'NAVBAR_COMP.LINKS.CONTACT', section: 'contacto' },
];

/** Anotaciones del hero: lado del render, altura en % y demora (90 ms entre cada una) */
export const S1_NOTES = [
  { key: 'DISC', side: 'l', top: 9, delay: .65, accent: false },
  { key: 'PATENT', side: 'r', top: 5, delay: .74, accent: true },
  { key: 'BELT', side: 'l', top: 21, delay: .83, accent: false },
  { key: 'ISOBUS', side: 'r', top: 17, delay: .92, accent: false },
] as const;

const IMG = 'assets/img/s1';

export const S1_STEPS: MechStep[] = [
  { view: 'superior', key: 'SUPERIOR', img: { src: `${IMG}/s1-superior.webp`, width: 1800, height: 1448 }, wide: true, figure: { value: '10–30', unit: 'mbar' } },
  { view: 'frente', key: 'FRENTE', img: { src: `${IMG}/s1-frente.webp`, width: 624, height: 1800 }, figure: { value: '36', unit: 'slots' } },
  { view: 'motor', key: 'MOTOR', img: { src: `${IMG}/s1-34-trasera.webp`, width: 666, height: 1800 }, patented: true },
  { view: 'perfil', key: 'PERFIL', img: { src: `${IMG}/s1-lateral-izquierdo.webp`, width: 507, height: 1800 }, figure: { value: '64', unit: 'slots' } },
  { view: 'trasera', key: 'TRASERA', img: { src: `${IMG}/s1-trasera.webp`, width: 625, height: 1800 } },
  { view: 'tres-cuartos', key: 'TRES_CUARTOS', img: { src: `${IMG}/s1-34-izquierda.webp`, width: 628, height: 1800 } },
];

export const S1_SPEC_ROWS: string[] = [
  'AIR_FLOW', 'AIR_PRESSURE', 'CROPS', 'DISC_SLOTS', 'BELT_SLOTS', 'SYSTEM', 'DRIVE',
  'MOTOR', 'WEIGHT', 'STRIKE', 'GATE', 'CONNECTIVITY', 'SPEED', 'SIZE',
];

export const S1_FACTS: string[] = ['SINCE', 'QUALITY', 'PATENTS', 'HQ'];

/** Video institucional: versión con locución en español y versión internacional */
export const S1_VIDEO: Record<Lang, string> = {
  es: 'assets/video/video-institucional-es.mp4',
  en: 'assets/video/video-institucional.mp4',
};

export const S1_VIDEO_POSTER = `${IMG}/s1-34-izquierda.webp`;
