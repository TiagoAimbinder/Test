export type ButtonPillSize = 'large' | 'small';

export interface ButtonPillConfig {
  label: string;
  size: ButtonPillSize;
  /** Con section se renderiza como link que hace scroll a esa sección, sin cambiar la URL */
  section?: string;
  /** Sin section se renderiza como <button> */
  typebutton: 'button' | 'submit';
  disabled: boolean;
  /** En mobile, la versión small oculta el círculo de la flecha */
  hideIconOnMobile: boolean;
  /** Ocupa todo el ancho en mobile, con el texto a la izquierda y la flecha a la derecha */
  stretchOnMobile: boolean;
}
