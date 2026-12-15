export interface FeatureNoteConfig {
  /** Dato destacado: "36 slots", "Patentado" */
  value: string;
  text: string;
  /** Lado del producto en desktop */
  side: 'l' | 'r';
  /** Altura en % del render (desktop) */
  top: number;
  /** Demora de la animación de entrada, en segundos */
  delay: number;
  accent: boolean;
}
