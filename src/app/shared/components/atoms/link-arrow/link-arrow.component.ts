import { Component, Input } from '@angular/core';
import { ScrollToDirective } from '../../../directives/scroll-to.directive';
import { IconComponent } from '../icon/icon.component';

/** Link secundario subrayado con flecha hacia abajo: lleva a una sección de la página */
@Component({
  selector: 'app-link-arrow',
  standalone: true,
  imports: [ScrollToDirective, IconComponent],
  host: { class: 'flex' },
  template: `
    <a class="group inline-flex items-center gap-2 border-b border-bone/45 px-0.5 py-2.5 font-bold text-bone no-underline transition-colors duration-200 hover:border-s1 hover:text-s1"
       [appScrollTo]="section">
      {{ label }}
      <app-icon name="arrow-down" class="size-[18px] transition-transform duration-300 ease-out group-hover:translate-y-0.5 motion-reduce:transition-none" />
    </a>
  `
})
export class LinkArrowComponent {
  @Input({ required: true }) label!: string;
  @Input({ required: true }) section!: string;
}
