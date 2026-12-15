import { Component, Input } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Lang } from '../../../../core/models/lang.model';
import { LangSwitchItem } from './lang-switch.model';

/** ES | EN: el idioma activo queda marcado, el otro es un link a la misma página */
@Component({
  selector: 'app-lang-switch',
  standalone: true,
  imports: [RouterLink, UpperCasePipe],
  host: { class: 'inline-flex gap-0.5 text-[.875rem] font-semibold' },
  template: `
    @for (item of items; track item.lang) {
      @if (item.lang === current) {
        <span class="rounded px-1.5 py-1 text-bone" aria-current="page">{{ item.lang | uppercase }}</span>
      } @else {
        <a class="rounded px-1.5 py-1 text-stone-soft no-underline hover:text-bone"
           [routerLink]="item.path" [attr.hreflang]="item.lang" [attr.lang]="item.lang">{{ item.lang | uppercase }}</a>
      }
    }
  `
})
export class LangSwitchComponent {
  @Input({ required: true }) current!: Lang;
  @Input({ required: true }) items!: LangSwitchItem[];
}
