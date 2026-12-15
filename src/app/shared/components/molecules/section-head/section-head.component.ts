import { Component, Input } from '@angular/core';

/** Título h2 + bajada de cada sección de la landing */
@Component({
  selector: 'app-section-head',
  standalone: true,
  host: { class: 'block max-w-[760px]' },
  template: `
    <h2 class="text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold leading-[1.05]" [id]="titleId">{{ title }}</h2>
    @if (text) {
      <p class="mt-[18px] max-w-[58ch] text-[1.1875rem] text-stone-soft">{{ text }}</p>
    }
  `
})
export class SectionHeadComponent {
  @Input({ required: true }) titleId!: string;
  @Input({ required: true }) title!: string;
  @Input() text?: string;
}
