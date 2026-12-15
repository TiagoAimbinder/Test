import { Component, Input } from '@angular/core';

/** Etiqueta chica junto a un título (por ejemplo, "Patentado") */
@Component({
  selector: 'app-tag',
  standalone: true,
  host: { class: 'inline-flex align-middle' },
  template: `
    <span class="ml-[.35em] rounded border px-2.5 py-1 text-[.8125rem] font-bold leading-[1.3] tracking-normal"
          [class]="accent ? 'border-s1 text-s1' : 'border-rule-strong text-stone-soft'">{{ label }}</span>
  `
})
export class TagComponent {
  @Input({ required: true }) label!: string;
  @Input() accent = false;
}
