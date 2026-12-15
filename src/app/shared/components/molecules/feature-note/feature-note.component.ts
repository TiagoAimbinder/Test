import { Component, Input } from '@angular/core';
import { FeatureNoteConfig } from './feature-note.model';

/**
 * Anotación de plano técnico del hero: punto verde junto al producto, línea guía y dato.
 * Se usa sobre un <li> dentro de la caja del render, así se ubica respecto del producto.
 */
@Component({
  selector: 'li[app-feature-note]',
  standalone: true,
  styleUrl: './feature-note.component.css',
  host: {
    '[class.is-r]': "config.side === 'r'",
    '[style.--top]': "config.top + '%'",
    '[style.--d]': "config.delay + 's'",
  },
  template: `
    <strong [class.text-s1]="config.accent">{{ config.value }}</strong>
    <span>{{ config.text }}</span>
  `
})
export class FeatureNoteComponent {
  @Input({ required: true }) config!: FeatureNoteConfig;
}
