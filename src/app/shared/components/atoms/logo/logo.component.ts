import { Component, Input } from '@angular/core';
import { LogoType } from './logo.model';

/**
 * Logos en SVG inline. El tamaño lo define quien lo usa con clases en el host:
 * wordmark por ancho (w-[200px]) y BPB por alto (h-[22px]).
 */
@Component({
  selector: 'app-logo',
  standalone: true,
  templateUrl: './logo.component.html',
  host: { class: 'block' }
})
export class LogoComponent {
  @Input({ required: true }) type!: LogoType;
}
