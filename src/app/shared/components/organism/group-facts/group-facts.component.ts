import { Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

/** Respaldo del grupo: BPB Group y sus datos clave */
@Component({
  selector: 'app-group-facts',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <section class="border-t border-rule py-[clamp(80px,12vw,160px)]" aria-labelledby="group-title">
      <div class="mx-auto grid w-full max-w-wrap grid-cols-1 items-end gap-[clamp(32px,6vw,96px)] px-gutter desk:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
        <div>
          <h2 id="group-title" class="max-w-[18ch] text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold leading-[1.05]">{{ 'S1_PAGE.GROUP.TITLE' | translate }}</h2>
          <p class="mt-[18px] max-w-[50ch] text-[1.1875rem] text-stone-soft">{{ 'S1_PAGE.GROUP.TEXT' | translate }}</p>
        </div>
        <dl class="grid grid-cols-2 border-t border-rule-strong">
          @for (fact of facts; track fact) {
            <div class="border-b border-rule py-[22px] odd:border-r odd:pr-4 even:pl-5">
              <dt class="text-[.9375rem] text-stone">{{ ('S1_PAGE.GROUP.FACTS.' + fact + '.LABEL') | translate }}</dt>
              <dd class="mt-1 text-[1.5rem] font-extrabold tracking-[-.01em]">{{ ('S1_PAGE.GROUP.FACTS.' + fact + '.VALUE') | translate }}</dd>
            </div>
          }
        </dl>
      </div>
    </section>
  `
})
export class GroupFactsComponent {
  /** Claves de S1_PAGE.GROUP.FACTS */
  @Input({ required: true }) facts!: string[];
}
