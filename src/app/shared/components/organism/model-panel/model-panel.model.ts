export interface ModelPanelImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface ModelPanelConfig {
  /** "S1": se muestra gigante de fondo y en el nombre ("Simpliseedty S1") */
  model: string;
  line: string;
  img: ModelPanelImage;
  /** Con link, todo el panel lleva a la landing del modelo y muestra el CTA */
  link?: string;
  cta?: string;
}
