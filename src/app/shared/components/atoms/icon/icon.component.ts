import { Component, Input } from '@angular/core';
import { IconName } from './icon.model';

/** Íconos de trazo. El tamaño se define en el host (size-[18px]) y el color hereda currentColor */
@Component({
  selector: 'app-icon',
  standalone: true,
  host: { class: 'inline-flex shrink-0' },
  template: `
    <svg class="size-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
      @switch (name) {
        @case ('arrow-right') { <path d="M5 12h14M13 6l6 6-6 6"/> }
        @case ('arrow-down') { <path d="M12 5v14M6 13l6 6 6-6"/> }
      }
    </svg>
  `
})
export class IconComponent {
  @Input({ required: true }) name!: IconName;
}
