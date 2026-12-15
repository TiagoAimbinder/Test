export type MechView = 'superior' | 'frente' | 'motor' | 'perfil' | 'trasera' | 'tres-cuartos';

export interface MechStep {
  view: MechView;
  /** Prefijo de traducción: S1_PAGE.MECH.VIEWS.<KEY> (LABEL, ALT, TITLE, TEXT) */
  key: string;
  img: { src: string; width: number; height: number };
  /** Render apaisado (vista superior): se ajusta al ancho del escenario */
  wide?: boolean;
  /** Cifra grande debajo del texto: "36 slots" */
  figure?: { value: string; unit: string };
  /** Etiqueta "Patentado" junto al título */
  patented?: boolean;
}
